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

export function downloadAsFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Simple function to download as text file with proper extension
export function downloadAsTextFile(content: string, filename: string, format: string) {
  // Always download as .txt file with the format name in the filename
  const textFilename = filename.replace(/\.[^.]+$/, '') + `-${format.toUpperCase()}.txt`;
  downloadAsText(content, textFilename);
  return textFilename;
}

// Individual format functions - all download as text files
export function downloadAsPDF(content: string, filename: string) {
  return downloadAsTextFile(content, filename, 'pdf');
}

export function downloadAsDOCX(content: string, filename: string) {
  return downloadAsTextFile(content, filename, 'docx');
}

export function downloadAsRTF(content: string, filename: string) {
  return downloadAsTextFile(content, filename, 'rtf');
}

export function downloadAsODT(content: string, filename: string) {
  return downloadAsTextFile(content, filename, 'odt');
}

export function downloadAsEPUB(content: string, filename: string) {
  return downloadAsTextFile(content, filename, 'epub');
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
