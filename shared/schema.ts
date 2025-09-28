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
  salesPersonImageUrl: text("sales_person_image_url"), // Individual sales person photo
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// Unified schema for all landing pages with conditional validation
export const insertLandingPageSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  templateType: z.enum(["customer", "kam"]).default("customer"),
  companyName: z.string().optional(),
  companyWebsite: z.string().optional(),
  logoUrl: z.string().url("Please enter a valid URL for the logo").min(1, "Logo URL is required"),
  thumbnailUrl: z.string().optional(),
  videoUrl: z.string().optional(),
  embedCode: z.string().min(1, "Embed code is required"),
  meetingLink: z.string().url("Please enter a valid meeting link").min(1, "Meeting link is required"),
  // KAM-specific fields (optional for backward compatibility)
  kamName: z.string().optional(),
  kamPosition: z.string().optional(),
  kamDescription: z.string().optional(),
  linkedinUrl: z.string().url("Please enter a valid LinkedIn URL").optional().or(z.literal("")),
  salesPersonImageUrl: z.string().url("Please enter a valid image URL").optional().or(z.literal("")),
}).refine((data) => {
  // Validate required fields based on template type
  if (data.templateType === "customer") {
    return data.companyName && data.companyName.length > 0;
  } else if (data.templateType === "kam") {
    return data.kamName && data.kamName.length > 0 && 
           data.kamPosition && data.kamPosition.length > 0;
  }
  return true;
}, {
  message: "Please fill in all required fields for your selected template type",
  path: ["templateType"], // This will highlight the template selection area
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLandingPage = z.infer<typeof insertLandingPageSchema>;
export type LandingPage = typeof landingPages.$inferSelect;
