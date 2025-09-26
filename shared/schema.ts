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

export const insertLandingPageSchema = createInsertSchema(landingPages).pick({
  slug: true,
  companyName: true,
  companyWebsite: true,
  logoUrl: true,
  thumbnailUrl: true,
  videoUrl: true,
  embedCode: true,
  meetingLink: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLandingPage = z.infer<typeof insertLandingPageSchema>;
export type LandingPage = typeof landingPages.$inferSelect;
