import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const jobDescriptions = pgTable("job_descriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  prompt: text("prompt").notNull(),
  extractedData: jsonb("extracted_data").notNull(),
  generatedJd: text("generated_jd").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const extractedDataSchema = z.object({
  role: z.string().optional(),
  experience: z.string().optional(),
  location: z.string().optional(),
  qualification: z.string().optional(),
  skills: z.string().optional(),
  department: z.string().optional(),
});

export const jdRequestSchema = z.object({
  prompt: z.string().min(1, "Prompt is required"),
});

export const fieldsUpdateSchema = z.object({
  role: z.string().optional(),
  experience: z.string().optional(),
  location: z.string().optional(),
  qualification: z.string().optional(),
  skills: z.string().optional(),
  department: z.string().optional(),
});

export const insertJobDescriptionSchema = createInsertSchema(jobDescriptions).omit({
  id: true,
  createdAt: true,
});

export type InsertJobDescription = z.infer<typeof insertJobDescriptionSchema>;
export type JobDescription = typeof jobDescriptions.$inferSelect;
export type ExtractedData = z.infer<typeof extractedDataSchema>;
export type JdRequest = z.infer<typeof jdRequestSchema>;
export type FieldsUpdate = z.infer<typeof fieldsUpdateSchema>;
