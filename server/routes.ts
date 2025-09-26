import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLandingPageSchema } from "@shared/schema";
import { z } from "zod";
import { LogoExtractor } from "./logoExtractor";
import { LogoGenerator } from "./logoGenerator";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Landing Pages API
  app.get('/api/landing-pages', async (req, res) => {
    try {
      const landingPages = await storage.getAllLandingPages();
      res.json(landingPages);
    } catch (error) {
      console.error("Error fetching landing pages:", error);
      res.status(500).json({ message: "Failed to fetch landing pages" });
    }
  });

  app.get('/api/landing-pages/:slug', async (req, res) => {
    try {
      const { slug } = req.params;
      const landingPage = await storage.getLandingPage(slug);
      
      if (!landingPage) {
        return res.status(404).json({ message: "Landing page not found" });
      }
      
      res.json(landingPage);
    } catch (error) {
      console.error("Error fetching landing page:", error);
      res.status(500).json({ message: "Failed to fetch landing page" });
    }
  });

  app.post('/api/landing-pages', async (req, res) => {
    try {
      const validatedData = insertLandingPageSchema.parse(req.body);
      
      // Clean up embed code: convert JSON-escaped quotes back to regular HTML quotes
      if (validatedData.embedCode) {
        validatedData.embedCode = validatedData.embedCode.replace(/\\"/g, '"');
      }
      
      // Handle logo from form data or extract/generate as fallback
      let logoUrl = validatedData.logoUrl || null;
      let generatedLogoUrl = validatedData.generatedLogoUrl || null;
      let logoSource = validatedData.logoSource || 'extracted';
      
      // Only attempt extraction/generation if no logo data provided
      if (!logoUrl && !generatedLogoUrl && validatedData.companyWebsite) {
        try {
          const logoResult = await LogoExtractor.extractLogo(validatedData.companyWebsite, validatedData.companyName);
          logoUrl = logoResult.logoUrl;
          console.log(`Logo extracted for ${validatedData.companyName}: ${logoUrl} (source: ${logoResult.source})`);
        } catch (error) {
          console.error("Logo extraction failed:", error);
          // Fall back to AI generation
          try {
            const logoGenerator = new LogoGenerator();
            const aiResult = await logoGenerator.generateLogo(validatedData.companyName);
            generatedLogoUrl = aiResult.logoUrl;
            logoUrl = aiResult.logoUrl; // Use generated as primary
            logoSource = 'generated';
            console.log(`AI logo generated as fallback for ${validatedData.companyName}: ${generatedLogoUrl}`);
          } catch (aiError) {
            console.error("AI logo generation also failed:", aiError);
            // Continue without logo
          }
        }
      } else if (!logoUrl && !generatedLogoUrl) {
        // No website and no existing logo data, try to generate logo with AI
        try {
          const logoGenerator = new LogoGenerator();
          const aiResult = await logoGenerator.generateLogo(validatedData.companyName);
          generatedLogoUrl = aiResult.logoUrl;
          logoUrl = aiResult.logoUrl;
          logoSource = 'generated';
          console.log(`AI logo generated for ${validatedData.companyName}: ${generatedLogoUrl}`);
        } catch (error) {
          console.error("AI logo generation failed:", error);
          // Continue without logo
        }
      }
      
      // Check if slug already exists
      const existing = await storage.getLandingPage(validatedData.slug);
      if (existing) {
        return res.status(400).json({ message: "Slug already exists" });
      }
      
      // Create landing page with extracted/generated logo
      const dataWithLogo = {
        ...validatedData,
        logoUrl,
        generatedLogoUrl,
        logoSource
      };
      
      const landingPage = await storage.createLandingPage(dataWithLogo);
      res.status(201).json(landingPage);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      console.error("Error creating landing page:", error);
      res.status(500).json({ message: "Failed to create landing page" });
    }
  });

  app.put('/api/landing-pages/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      
      // Clean up embed code: convert JSON-escaped quotes back to regular HTML quotes
      if (updates.embedCode) {
        updates.embedCode = updates.embedCode.replace(/\\"/g, '"');
      }
      
      // Handle logo updates from form data or extract if website changed
      if (updates.generatedLogoUrl || updates.logoSource) {
        // Form provided logo data, use it
        console.log(`Logo updated from form: ${updates.logoUrl || updates.generatedLogoUrl} (source: ${updates.logoSource})`);
      } else if (updates.companyWebsite) {
        // Website was updated, try extraction
        try {
          const logoResult = await LogoExtractor.extractLogo(updates.companyWebsite, updates.companyName);
          updates.logoUrl = logoResult.logoUrl;
          updates.logoSource = 'extracted';
          console.log(`Logo updated via extraction: ${updates.logoUrl} (source: ${logoResult.source})`);
        } catch (error) {
          console.error("Logo extraction failed during update:", error);
          // Continue without updating logo
        }
      }
      
      const updatedLandingPage = await storage.updateLandingPage(id, updates);
      
      if (!updatedLandingPage) {
        return res.status(404).json({ message: "Landing page not found" });
      }
      
      res.json(updatedLandingPage);
    } catch (error) {
      console.error("Error updating landing page:", error);
      res.status(500).json({ message: "Failed to update landing page" });
    }
  });

  app.delete('/api/landing-pages/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteLandingPage(id);
      
      if (!success) {
        return res.status(404).json({ message: "Landing page not found" });
      }
      
      res.json({ message: "Landing page deleted successfully" });
    } catch (error) {
      console.error("Error deleting landing page:", error);
      res.status(500).json({ message: "Failed to delete landing page" });
    }
  });

  // Logo Generation API
  const logoGenerator = new LogoGenerator();

  app.post('/api/generate-logo', async (req, res) => {
    try {
      const { companyName, industry, style } = req.body;
      
      if (!companyName) {
        return res.status(400).json({ message: "Company name is required" });
      }

      const result = await logoGenerator.generateLogo(companyName, industry, style);
      res.json(result);
    } catch (error) {
      console.error("Error generating logo:", error);
      const message = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({ message: `Failed to generate logo: ${message}` });
    }
  });

  app.post('/api/generate-logo/variations', async (req, res) => {
    try {
      const { companyName, industry, count = 3 } = req.body;
      
      if (!companyName) {
        return res.status(400).json({ message: "Company name is required" });
      }

      const results = await logoGenerator.generateVariations(companyName, count, industry);
      res.json({ variations: results });
    } catch (error) {
      console.error("Error generating logo variations:", error);
      const message = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({ message: `Failed to generate logo variations: ${message}` });
    }
  });

  app.post('/api/generate-logo/industry', async (req, res) => {
    try {
      const { companyName, industry } = req.body;
      
      if (!companyName || !industry) {
        return res.status(400).json({ message: "Company name and industry are required" });
      }

      const result = await logoGenerator.generateIndustryLogo(companyName, industry);
      res.json(result);
    } catch (error) {
      console.error("Error generating industry logo:", error);
      const message = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({ message: `Failed to generate industry logo: ${message}` });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
