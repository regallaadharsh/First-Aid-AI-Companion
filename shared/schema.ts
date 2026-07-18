import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const emergencyTypes = pgTable("emergency_types", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  priority: text("priority").notNull(), // 'critical', 'urgent', 'important'
  estimatedTime: text("estimated_time").notNull(),
});

export const emergencySteps = pgTable("emergency_steps", {
  id: varchar("id").primaryKey(),
  emergencyTypeId: varchar("emergency_type_id").notNull(),
  stepNumber: integer("step_number").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  visualHint: text("visual_hint"),
  warning: text("warning"),
  equipment: json("equipment").$type<string[]>().default([]),
  audioText: text("audio_text").notNull(),
});

export const translations = pgTable("translations", {
  id: varchar("id").primaryKey(),
  language: text("language").notNull(),
  key: text("key").notNull(),
  value: text("value").notNull(),
});

export const emergencyContacts = pgTable("emergency_contacts", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  number: text("number").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // 'emergency', 'poison', 'mental-health'
  priority: integer("priority").notNull(),
});

export const insertEmergencyTypeSchema = createInsertSchema(emergencyTypes);
export const insertEmergencyStepSchema = createInsertSchema(emergencySteps);
export const insertTranslationSchema = createInsertSchema(translations);
export const insertEmergencyContactSchema = createInsertSchema(emergencyContacts);

export type EmergencyType = typeof emergencyTypes.$inferSelect;
export type EmergencyStep = typeof emergencySteps.$inferSelect;
export type Translation = typeof translations.$inferSelect;
export type EmergencyContact = typeof emergencyContacts.$inferSelect;

export type InsertEmergencyType = z.infer<typeof insertEmergencyTypeSchema>;
export type InsertEmergencyStep = z.infer<typeof insertEmergencyStepSchema>;
export type InsertTranslation = z.infer<typeof insertTranslationSchema>;
export type InsertEmergencyContact = z.infer<typeof insertEmergencyContactSchema>;
