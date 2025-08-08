import { randomUUID } from "crypto";

// Security+ Study App Storage Interface
// This app is focused on Security+ exam preparation and doesn't require user management
// Storage interface kept minimal for potential future expansion

export interface IStorage {
  // Currently no storage operations needed for Security+ study app
  // Questions and progress are handled client-side
  healthCheck(): Promise<boolean>;
}

export class MemStorage implements IStorage {
  constructor() {
    // Minimal storage implementation
  }

  async healthCheck(): Promise<boolean> {
    return true;
  }
}

export const storage = new MemStorage();
