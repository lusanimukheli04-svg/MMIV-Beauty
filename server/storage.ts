import { db } from "./db";
import { services, type Service } from "@shared/schema";

export interface IStorage {
  getServices(): Promise<Service[]>;
}

export class DatabaseStorage implements IStorage {
  async getServices(): Promise<Service[]> {
    return await db.select().from(services).orderBy(services.category, services.id);
  }
}

export const storage = new DatabaseStorage();
