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
  templateType: varchar("template_type", { length: 20 }).default("customer").notNull(), // "customer" or "kam"
  companyName: text("company_name").notNull(),
  companyWebsite: text("company_website"),
  logoUrl: text("logo_url"), // Company/D-ID logo URL
  thumbnailUrl: text("thumbnail_url"), // Video thumbnail for agent activation
  videoUrl: text("video_url"), // D-ID video URL to play instead of agent
  embedCode: text("embed_code").notNull(),
  meetingLink: text("meeting_link").notNull(),
  // KAM-specific fields
  kamName: text("kam_name"), // Key Account Manager name
  kamPosition: text("kam_position"), // Position/title
  kamDescription: text("kam_description"), // Short description
  linkedinUrl: text("linkedin_url"), // LinkedIn profile URL
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// Base schema for both types
const baseLandingPageSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  templateType: z.enum(["customer", "kam"]).default("customer"),
  embedCode: z.string().min(1, "Embed code is required"),
  meetingLink: z.string().url("Please enter a valid meeting link").min(1, "Meeting link is required"),
  thumbnailUrl: z.string().optional(),
  videoUrl: z.string().optional(),
});

// Customer landing page schema
export const insertCustomerLandingPageSchema = baseLandingPageSchema.extend({
  companyName: z.string().min(1, "Company name is required"),
  companyWebsite: z.string().optional(),
  logoUrl: z.string().url("Please enter a valid URL for the logo").min(1, "Logo URL is required"),
});

// KAM landing page schema
export const insertKamLandingPageSchema = baseLandingPageSchema.extend({
  companyName: z.literal("D-ID").default("D-ID"), // Always D-ID for KAM pages
  logoUrl: z.string().url("Please enter a valid URL for the D-ID logo").min(1, "Logo URL is required"),
  kamName: z.string().min(1, "KAM name is required"),
  kamPosition: z.string().min(1, "Position is required"),
  kamDescription: z.string().optional(),
  linkedinUrl: z.string().url("Please enter a valid LinkedIn URL").optional(),
});

// Union schema for all landing pages
export const insertLandingPageSchema = z.discriminatedUnion("templateType", [
  insertCustomerLandingPageSchema.extend({ templateType: z.literal("customer") }),
  insertKamLandingPageSchema.extend({ templateType: z.literal("kam") })
]);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLandingPage = z.infer<typeof insertLandingPageSchema>;
export type LandingPage = typeof landingPages.$inferSelect;
