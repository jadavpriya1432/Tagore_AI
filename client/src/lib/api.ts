import { apiRequest } from "./queryClient";

export interface ExtractedData {
  role?: string;
  experience?: string;
  location?: string;
  qualification?: string;
  skills?: string;
  department?: string;
}

export interface JdGenerationResult {
  id: string;
  extractedData: ExtractedData;
  regeneratedPrompt: string;
  jobDescription: string;
}

export async function processPrompt(prompt: string): Promise<JdGenerationResult> {
  const response = await apiRequest("POST", "/api/jd/process-prompt", { prompt });
  return response.json();
}

export async function generateFromFields(fields: ExtractedData): Promise<JdGenerationResult> {
  const response = await apiRequest("POST", "/api/jd/generate-from-fields", fields);
  return response.json();
}

export async function getJobHistory(): Promise<any[]> {
  const response = await apiRequest("GET", "/api/jd/history");
  return response.json();
}

export function downloadAsText(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
