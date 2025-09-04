import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "your-api-key-here"
});

export interface ExtractedJobData {
  role?: string;
  experience?: string;
  location?: string;
  qualification?: string;
  skills?: string;
  department?: string;
}

export interface JdGenerationResult {
  extractedData: ExtractedJobData;
  regeneratedPrompt: string;
  jobDescription: string;
}

export async function processJobPrompt(prompt: string): Promise<JdGenerationResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an expert HR assistant that extracts structured job requirements from natural language prompts and generates professional job descriptions.

Extract the following fields from the prompt:
- role: Job title/position
- experience: Experience level (e.g., "0-1", "2-3", "3-5", "5+", "10+")
- location: Job location
- qualification: Required education/certifications
- skills: Required skills and technologies
- department: Department/function

Then generate:
1. A clean, regenerated prompt based on the extracted data
2. A comprehensive job description with sections: Job Summary, Key Responsibilities, Required Qualifications, and Preferred Skills

Respond with JSON in this exact format:
{
  "extractedData": {
    "role": "string",
    "experience": "string", 
    "location": "string",
    "qualification": "string",
    "skills": "string",
    "department": "string"
  },
  "regeneratedPrompt": "string",
  "jobDescription": "string"
}`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result as JdGenerationResult;
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    if (error?.status === 429) {
      throw new Error("API quota exceeded. Please check your OpenAI billing and usage limits.");
    }
    throw new Error("Failed to process job prompt. Please try again.");
  }
}

export async function generateJdFromFields(fields: ExtractedJobData): Promise<JdGenerationResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an expert HR assistant. Generate a professional job description and natural language prompt from the provided structured fields.

Create:
1. A natural language prompt that describes the job requirements
2. A comprehensive job description with sections: Job Summary, Key Responsibilities, Required Qualifications, and Preferred Skills

Respond with JSON in this exact format:
{
  "extractedData": {
    "role": "string",
    "experience": "string", 
    "location": "string",
    "qualification": "string",
    "skills": "string",
    "department": "string"
  },
  "regeneratedPrompt": "string",
  "jobDescription": "string"
}`
        },
        {
          role: "user",
          content: `Generate job description from these fields:
Role: ${fields.role || "Not specified"}
Experience: ${fields.experience || "Not specified"}
Location: ${fields.location || "Not specified"}
Qualification: ${fields.qualification || "Not specified"}
Skills: ${fields.skills || "Not specified"}
Department: ${fields.department || "Not specified"}`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    return result as JdGenerationResult;
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    if (error?.status === 429) {
      throw new Error("API quota exceeded. Please check your OpenAI billing and usage limits.");
    }
    throw new Error("Failed to generate job description. Please try again.");
  }
}
