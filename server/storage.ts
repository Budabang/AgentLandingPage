import { 
  users, 
  landingPages,
  type User, 
  type InsertUser,
  type LandingPage,
  type InsertLandingPage,
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Landing page operations
  getLandingPage(slug: string): Promise<LandingPage | undefined>;
  getAllLandingPages(): Promise<LandingPage[]>;
  createLandingPage(landingPage: InsertLandingPage): Promise<LandingPage>;
  updateLandingPage(id: number, updates: Partial<LandingPage>): Promise<LandingPage | undefined>;
  deleteLandingPage(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private landingPages: Map<number, LandingPage>;
  private landingPagesBySlug: Map<string, LandingPage>;
  currentId: number;
  currentLandingPageId: number;

  constructor() {
    this.users = new Map();
    this.landingPages = new Map();
    this.landingPagesBySlug = new Map();
    this.currentId = 1;
    this.currentLandingPageId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getLandingPage(slug: string): Promise<LandingPage | undefined> {
    return this.landingPagesBySlug.get(slug);
  }

  async getAllLandingPages(): Promise<LandingPage[]> {
    return Array.from(this.landingPages.values());
  }

  async createLandingPage(insertLandingPage: InsertLandingPage): Promise<LandingPage> {
    const id = this.currentLandingPageId++;
    const landingPage: LandingPage = {
      ...insertLandingPage,
      id,
      logoUrl: insertLandingPage.logoUrl || null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.landingPages.set(id, landingPage);
    this.landingPagesBySlug.set(landingPage.slug, landingPage);
    
    return landingPage;
  }

  async updateLandingPage(id: number, updates: Partial<LandingPage>): Promise<LandingPage | undefined> {
    const existing = this.landingPages.get(id);
    if (!existing) return undefined;

    const updated: LandingPage = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    
    this.landingPages.set(id, updated);
    this.landingPagesBySlug.delete(existing.slug);
    this.landingPagesBySlug.set(updated.slug, updated);
    
    return updated;
  }

  async deleteLandingPage(id: number): Promise<boolean> {
    const existing = this.landingPages.get(id);
    if (!existing) return false;

    this.landingPages.delete(id);
    this.landingPagesBySlug.delete(existing.slug);
    
    return true;
  }
}

export const storage = new MemStorage();
