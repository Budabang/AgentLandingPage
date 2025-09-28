import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLandingPageSchema } from "@shared/schema";
import { z } from "zod";
// import { LogoExtractor } from "./logoExtractor"; // No longer needed for manual uploads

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
      
      // Check if slug already exists
      const existing = await storage.getLandingPage(validatedData.slug);
      if (existing) {
        return res.status(400).json({ message: "Slug already exists" });
      }
      
      // Create landing page (logo will be uploaded separately)
      const landingPage = await storage.createLandingPage(validatedData);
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
      
      // Create a flexible update schema for partial updates
      const updateSchema = z.object({
        slug: z.string().min(1, "Slug is required").optional(),
        templateType: z.enum(["customer", "kam"]).optional(),
        companyName: z.string().optional(),
        companyWebsite: z.string().optional(),
        logoUrl: z.string().url("Please enter a valid URL for the logo").optional().or(z.literal("")),
        thumbnailUrl: z.string().optional(),
        videoUrl: z.string().optional(),
        embedCode: z.string().min(1, "Embed code is required").optional(),
        meetingLink: z.string().url("Please enter a valid meeting link").optional(),
        kamName: z.string().optional(),
        kamPosition: z.string().optional(),
        kamDescription: z.string().optional(),
        linkedinUrl: z.string().url("Please enter a valid LinkedIn URL").optional().or(z.literal("")),
        salesPersonImageUrl: z.string().url("Please enter a valid image URL").optional().or(z.literal("")),
      });
      
      const validatedData = updateSchema.parse(req.body);
      
      // Clean up embed code: convert JSON-escaped quotes back to regular HTML quotes
      if (validatedData.embedCode) {
        validatedData.embedCode = validatedData.embedCode.replace(/\\"/g, '"');
      }
      
      // Filter out undefined values to preserve existing data
      const filteredData = Object.fromEntries(
        Object.entries(validatedData).filter(([, value]) => value !== undefined)
      );
      
      const updatedLandingPage = await storage.updateLandingPage(id, filteredData);
      
      if (!updatedLandingPage) {
        return res.status(404).json({ message: "Landing page not found" });
      }
      
      res.json(updatedLandingPage);
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error("Validation errors:", error.errors);
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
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

  const httpServer = createServer(app);

  return httpServer;
}
