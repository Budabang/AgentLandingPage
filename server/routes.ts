import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLandingPageSchema } from "@shared/schema";
import { z } from "zod";
import { LogoExtractor } from "./logoExtractor";
import multer from "multer";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Set up multer for file uploads
  const storage_multer = multer.diskStorage({
    destination: (req, file, cb) => {
      const uploadDir = path.join(process.cwd(), 'attached_assets');
      // Ensure directory exists
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      // Generate unique filename with timestamp
      const timestamp = Date.now();
      const ext = path.extname(file.originalname);
      const name = path.basename(file.originalname, ext);
      const filename = `${name}_${timestamp}${ext}`;
      cb(null, filename);
    }
  });

  const upload = multer({ 
    storage: storage_multer,
    fileFilter: (req, file, cb) => {
      // Only allow image files
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(null, false);
      }
    },
    limits: {
      fileSize: 5 * 1024 * 1024 // 5MB limit
    }
  });

  // Logo upload endpoint
  app.post('/api/upload-logo', upload.single('logo'), (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }
      
      // Return the relative path that can be used in the frontend
      const logoUrl = `attached_assets/${req.file.filename}`;
      res.json({ logoUrl });
    } catch (error) {
      console.error('Logo upload error:', error);
      res.status(500).json({ message: 'Upload failed' });
    }
  });
  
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
      
      // Extract logo from company website if provided
      let logoUrl = null;
      if (validatedData.companyWebsite) {
        try {
          const logoResult = await LogoExtractor.extractLogo(validatedData.companyWebsite, validatedData.companyName);
          logoUrl = logoResult.logoUrl;
          console.log(`Logo extracted for ${validatedData.companyName}: ${logoUrl} (source: ${logoResult.source})`);
        } catch (error) {
          console.error("Logo extraction failed:", error);
          // Continue without logo
        }
      }
      
      // Check if slug already exists
      const existing = await storage.getLandingPage(validatedData.slug);
      if (existing) {
        return res.status(400).json({ message: "Slug already exists" });
      }
      
      // Create landing page with extracted logo
      const dataWithLogo = {
        ...validatedData,
        logoUrl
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
      
      // Extract logo if company website was updated
      if (updates.companyWebsite) {
        try {
          const logoResult = await LogoExtractor.extractLogo(updates.companyWebsite, updates.companyName);
          updates.logoUrl = logoResult.logoUrl;
          console.log(`Logo updated: ${updates.logoUrl} (source: ${logoResult.source})`);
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

  const httpServer = createServer(app);

  return httpServer;
}
