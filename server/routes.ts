import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Emergency Types Routes
  app.get("/api/emergency-types", async (req, res) => {
    try {
      const emergencyTypes = await storage.getEmergencyTypes();
      res.json(emergencyTypes);
    } catch (error) {
      res.status(500).json({ message: "Failed to get emergency types" });
    }
  });

  app.get("/api/emergency-types/:id", async (req, res) => {
    try {
      const emergencyType = await storage.getEmergencyType(req.params.id);
      if (!emergencyType) {
        return res.status(404).json({ message: "Emergency type not found" });
      }
      res.json(emergencyType);
    } catch (error) {
      res.status(500).json({ message: "Failed to get emergency type" });
    }
  });

  // Emergency Steps Routes
  app.get("/api/emergency-types/:id/steps", async (req, res) => {
    try {
      const steps = await storage.getEmergencySteps(req.params.id);
      res.json(steps);
    } catch (error) {
      res.status(500).json({ message: "Failed to get emergency steps" });
    }
  });

  app.get("/api/emergency-steps/:id", async (req, res) => {
    try {
      const step = await storage.getEmergencyStep(req.params.id);
      if (!step) {
        return res.status(404).json({ message: "Emergency step not found" });
      }
      res.json(step);
    } catch (error) {
      res.status(500).json({ message: "Failed to get emergency step" });
    }
  });

  // Emergency Contacts Routes
  app.get("/api/emergency-contacts", async (req, res) => {
    try {
      const contacts = await storage.getEmergencyContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Failed to get emergency contacts" });
    }
  });

  // Translations Routes
  app.get("/api/translations/:language", async (req, res) => {
    try {
      const translations = await storage.getTranslations(req.params.language);
      res.json(translations);
    } catch (error) {
      res.status(500).json({ message: "Failed to get translations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
