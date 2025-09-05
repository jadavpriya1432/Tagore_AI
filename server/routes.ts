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
      
      // If quota exceeded, provide demo response for layout testing
      if (error instanceof Error && error.message.includes("quota exceeded")) {
        const demoResult = {
          id: "demo-id",
          extractedData: {
            role: "Software Engineer",
            experience: "3-5",
            location: "San Francisco, CA",
            qualification: "Bachelor's in Computer Science",
            skills: "React, Node.js, MongoDB, TypeScript",
            department: "Engineering"
          },
          regeneratedPrompt: "Need Software Engineer for San Francisco with 3-5 years experience in React and Node.js",
          jobDescription: "**Job Summary**\nWe are seeking a skilled Software Engineer to join our dynamic engineering team in San Francisco. The ideal candidate will have 3-5 years of experience building modern web applications.\n\n**Key Responsibilities**\n• Develop and maintain high-quality web applications using React and Node.js\n• Collaborate with cross-functional teams to deliver robust software solutions\n• Write clean, maintainable, and well-documented code\n• Participate in code reviews and technical discussions\n\n**Required Qualifications**\n• Bachelor's degree in Computer Science or related field\n• 3-5 years of professional software development experience\n• Strong proficiency in React, Node.js, and MongoDB\n• Experience with TypeScript and modern development tools\n\n**Preferred Skills**\n• Experience with cloud platforms (AWS, Azure, GCP)\n• Knowledge of software testing frameworks\n• Strong problem-solving and communication skills"
        };
        
        res.json(demoResult);
        return;
      }
      
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to process prompt" 
      });
    }
  });

  // Generate JD from structured fields
  app.post("/api/jd/generate-from-fields", async (req, res) => {
    let fields;
    try {
      fields = fieldsUpdateSchema.parse(req.body);
      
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
      
      // If quota exceeded, provide demo response for layout testing
      if (error instanceof Error && error.message.includes("quota exceeded") && fields) {
        const demoResult = {
          id: "demo-id",
          extractedData: fields,
          regeneratedPrompt: `Need ${fields.role || 'Professional'} for ${fields.location || 'Remote'} with ${fields.experience || 'relevant'} years experience`,
          jobDescription: `**Job Summary**\nWe are seeking a ${fields.role || 'Professional'} to join our team${fields.location ? ` in ${fields.location}` : ''}. The ideal candidate will have ${fields.experience || 'relevant'} years of experience${fields.skills ? ` in ${fields.skills}` : ''}.\n\n**Key Responsibilities**\n• Lead and execute key projects within ${fields.department || 'the team'}\n• Collaborate with cross-functional teams to deliver results\n• Apply expertise in ${fields.skills || 'relevant technologies'}\n• Contribute to team growth and knowledge sharing\n\n**Required Qualifications**\n• ${fields.qualification || 'Relevant degree or equivalent experience'}\n• ${fields.experience || 'Relevant'} years of professional experience\n• Strong skills in ${fields.skills || 'relevant technologies'}\n• Excellent problem-solving and communication abilities\n\n**Preferred Skills**\n• Experience in ${fields.department || 'the industry'}\n• Leadership and mentoring capabilities\n• Strong analytical and strategic thinking skills`
        };
        
        res.json(demoResult);
        return;
      }
      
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
