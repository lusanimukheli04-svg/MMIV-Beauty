import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { services } from "@shared/schema";
import { db } from "./db";

async function seedDatabase() {
  const existing = await storage.getServices();
  if (existing.length > 0) return;

  const initialServices = [
    // Acrylic
    { category: "Acrylic", name: "Natural nails with art", price: 180 },
    { category: "Acrylic", name: "Plain extensions", price: 180 },
    { category: "Acrylic", name: "Extensions with art", price: 230 },
    // Gel Services
    { category: "Gel Services", name: "Soft gel on natural", price: 180 },
    { category: "Gel Services", name: "Soft gel extension (Gel X)", price: 230 },
    { category: "Gel Services", name: "Polygel on natural", price: 180 },
    { category: "Gel Services", name: "Polygel extension", price: 230 },
    // Pedicures
    { category: "Pedicures", name: "Acrylic Toes", price: 180 },
    { category: "Pedicures", name: "Gel-ish Toes", price: 150 },
    // Soak Off
    { category: "Soak Off", name: "Complete removal", price: 60 },
    { category: "Soak Off", name: "Removal and soft gel overlay", price: 120 },
    // Buff and Shine
    { category: "Buff and Shine", name: "Plain gel service", price: 120 },
    { category: "Buff and Shine", name: "Gel service with art", price: 150 },
    // Wig Services
    { category: "Wig Services", name: "Glamour Spray installation", price: 120 },
    { category: "Wig Services", name: "BlingGirl Glue installation", price: 150 },
    { category: "Wig Services", name: "Wash + Treatment", price: 120 },
    { category: "Wig Services", name: "Wash + Treatment + Style", price: 150 },
  ];

  await db.insert(services).values(initialServices);
  console.log("Database seeded with services");
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the database on startup
  seedDatabase().catch(console.error);

  app.get(api.services.list.path, async (_req, res) => {
    const allServices = await storage.getServices();
    res.json(allServices);
  });

  return httpServer;
}
