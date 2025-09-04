import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { jdRequestSchema, fieldsUpdateSchema } from "@shared/schema";
import { processJobPrompt, generateJdFromFields } from "./services/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Process natural language prompt
  app.post("/api/jd/process-prompt", async (req, res) => {
    try {
      const { prompt } = jdRequestSchema.parse(req.body);
      
      const result = await processJobPrompt(prompt);
      
      // Store the generated JD
      const savedJd = await storage.createJobDescription({
        prompt,
        extractedData: result.extractedData,
        generatedJd: result.jobDescription,
      });

      res.json({
        id: savedJd.id,
        extractedData: result.extractedData,
        regeneratedPrompt: result.regeneratedPrompt,
        jobDescription: result.jobDescription,
      });
    } catch (error) {
      console.error("Error processing prompt:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to process prompt" 
      });
    }
  });

  // Generate JD from structured fields
  app.post("/api/jd/generate-from-fields", async (req, res) => {
    try {
      const fields = fieldsUpdateSchema.parse(req.body);
      
      const result = await generateJdFromFields(fields);
      
      // Store the generated JD
      const savedJd = await storage.createJobDescription({
        prompt: result.regeneratedPrompt,
        extractedData: result.extractedData,
        generatedJd: result.jobDescription,
      });

      res.json({
        id: savedJd.id,
        extractedData: result.extractedData,
        regeneratedPrompt: result.regeneratedPrompt,
        jobDescription: result.jobDescription,
      });
    } catch (error) {
      console.error("Error generating from fields:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to generate job description" 
      });
    }
  });

  // Get all job descriptions
  app.get("/api/jd/history", async (req, res) => {
    try {
      const jobDescriptions = await storage.getAllJobDescriptions();
      res.json(jobDescriptions);
    } catch (error) {
      console.error("Error fetching history:", error);
      res.status(500).json({ message: "Failed to fetch job descriptions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
