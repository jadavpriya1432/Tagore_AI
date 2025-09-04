import { type JobDescription, type InsertJobDescription, type ExtractedData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getJobDescription(id: string): Promise<JobDescription | undefined>;
  createJobDescription(jd: InsertJobDescription): Promise<JobDescription>;
  getAllJobDescriptions(): Promise<JobDescription[]>;
}

export class MemStorage implements IStorage {
  private jobDescriptions: Map<string, JobDescription>;

  constructor() {
    this.jobDescriptions = new Map();
  }

  async getJobDescription(id: string): Promise<JobDescription | undefined> {
    return this.jobDescriptions.get(id);
  }

  async createJobDescription(insertJd: InsertJobDescription): Promise<JobDescription> {
    const id = randomUUID();
    const jd: JobDescription = { 
      ...insertJd, 
      id,
      createdAt: new Date()
    };
    this.jobDescriptions.set(id, jd);
    return jd;
  }

  async getAllJobDescriptions(): Promise<JobDescription[]> {
    return Array.from(this.jobDescriptions.values());
  }
}

export const storage = new MemStorage();
