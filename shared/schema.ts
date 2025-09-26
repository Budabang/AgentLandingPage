import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const landingPages = pgTable("landing_pages", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  companyName: text("company_name").notNull(),
  companyWebsite: text("company_website"),
  logoUrl: text("logo_url"), // Auto-extracted from website
  thumbnailUrl: text("thumbnail_url"), // Video thumbnail for agent activation
  videoUrl: text("video_url"), // D-ID video URL to play instead of agent
  embedCode: text("embed_code").notNull(),
  meetingLink: text("meeting_link").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertLandingPageSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  companyName: z.string().min(1, "Company name is required"),
  companyWebsite: z.string().optional(),
  logoUrl: z.string().url("Please enter a valid URL for the logo").min(1, "Logo URL is required"),
  thumbnailUrl: z.string().optional(),
  videoUrl: z.string().optional(),
  embedCode: z.string().min(1, "Embed code is required"),
  meetingLink: z.string().url("Please enter a valid meeting link").min(1, "Meeting link is required"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLandingPage = z.infer<typeof insertLandingPageSchema>;
export type LandingPage = typeof landingPages.$inferSelect;
