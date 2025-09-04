import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { FileText, Copy, Download, Edit, FileType, File, FileCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { copyToClipboard, downloadAsText } from "@/lib/api";
import { ExtractedData } from "@/lib/api";

interface GeneratedJdProps {
  jobDescription: string;
  extractedData: ExtractedData;
  isLoading: boolean;
}

export function GeneratedJd({ jobDescription, extractedData, isLoading }: GeneratedJdProps) {
  const { toast } = useToast();
  const [editMode, setEditMode] = useState(false);

  const handleCopy = async () => {
    try {
      await copyToClipboard(jobDescription);
      toast({
        title: "Success",
        description: "Job description copied to clipboard!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleDownload = (format: string) => {
    const filename = `job-description-${extractedData.role?.toLowerCase().replace(/\s+/g, '-') || 'untitled'}`;
    
    switch (format) {
      case 'txt':
        downloadAsText(jobDescription, `${filename}.txt`);
        break;
      case 'docx':
        downloadAsText(jobDescription, `${filename}.txt`);
        toast({
          title: "Info",
          description: "DOCX download will be available soon. Downloaded as text file.",
        });
        break;
      case 'odt':
        downloadAsText(jobDescription, `${filename}.txt`);
        toast({
          title: "Info",
          description: "ODT download will be available soon. Downloaded as text file.",
        });
        break;
      case 'rtf':
        downloadAsText(jobDescription, `${filename}.txt`);
        toast({
          title: "Info",
          description: "RTF download will be available soon. Downloaded as text file.",
        });
        break;
      case 'pdf':
        downloadAsText(jobDescription, `${filename}.txt`);
        toast({
          title: "Info",
          description: "PDF download will be available soon. Downloaded as text file.",
        });
        break;
      case 'html':
        const htmlContent = `<!DOCTYPE html><html><head><title>${extractedData.role || 'Job Description'}</title></head><body><pre>${jobDescription}</pre></body></html>`;
        downloadAsText(htmlContent, `${filename}.html`);
        break;
      case 'epub':
        downloadAsText(jobDescription, `${filename}.txt`);
        toast({
          title: "Info",
          description: "EPUB download will be available soon. Downloaded as text file.",
        });
        break;
      case 'md':
        downloadAsText(jobDescription, `${filename}.md`);
        break;
    }
    
    toast({
      title: "Success",
      description: `Job description downloaded as ${format.toUpperCase()}!`,
    });
  };

  const formatJobDescription = (jd: string) => {
    if (!jd) return null;
    
    // Split by common section headers and format
    const sections = jd.split(/\n\n+/);
    
    return sections.map((section, index) => {
      const lines = section.split('\n');
      const isHeader = lines[0] && (
        lines[0].includes('Summary') ||
        lines[0].includes('Responsibilities') ||
        lines[0].includes('Qualifications') ||
        lines[0].includes('Skills') ||
        lines[0].includes('Requirements')
      );
      
      if (isHeader) {
        return (
          <div key={index} className="mb-4">
            <h4 className="font-semibold text-foreground mb-2">{lines[0]}</h4>
            {lines.slice(1).map((line, lineIndex) => (
              <p key={lineIndex} className="text-muted-foreground leading-relaxed mb-1">
                {line}
              </p>
            ))}
          </div>
        );
      }
      
      return (
        <div key={index} className="mb-4">
          {lines.map((line, lineIndex) => (
            <p key={lineIndex} className="text-muted-foreground leading-relaxed mb-1">
              {line}
            </p>
          ))}
        </div>
      );
    });
  };

  return (
    <div>
      <Card className="shadow-lg border border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-cyan-500 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Generated Job Description</h2>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                data-testid="button-copy"
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                disabled={!jobDescription || isLoading}
                className="p-2 hover:bg-muted"
                title="Copy to clipboard"
              >
                <Copy className="w-4 h-4" />
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    data-testid="button-download"
                    variant="ghost"
                    size="sm"
                    disabled={!jobDescription || isLoading}
                    className="p-2 hover:bg-muted"
                    title="Download options"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleDownload('docx')} data-testid="download-docx">
                    <FileCode className="w-4 h-4 mr-2 text-blue-500" />
                    Download as DOCX
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownload('odt')} data-testid="download-odt">
                    <FileType className="w-4 h-4 mr-2 text-orange-500" />
                    Download as ODT
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownload('rtf')} data-testid="download-rtf">
                    <File className="w-4 h-4 mr-2 text-purple-500" />
                    Download as RTF
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownload('pdf')} data-testid="download-pdf">
                    <File className="w-4 h-4 mr-2 text-red-500" />
                    Download as PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownload('txt')} data-testid="download-txt">
                    <FileType className="w-4 h-4 mr-2 text-gray-500" />
                    Download as TXT
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownload('html')} data-testid="download-html">
                    <FileCode className="w-4 h-4 mr-2 text-green-500" />
                    Download as HTML (Zipped)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownload('epub')} data-testid="download-epub">
                    <File className="w-4 h-4 mr-2 text-indigo-500" />
                    Download as EPUB
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownload('md')} data-testid="download-md">
                    <FileType className="w-4 h-4 mr-2 text-cyan-500" />
                    Download as Markdown
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          
          {/* JD Content */}
          <div data-testid="jd-content" className="space-y-4 text-sm min-h-[400px]">
            {isLoading ? (
              <div className="space-y-4">
                <div className="loading-shimmer h-4 rounded"></div>
                <div className="loading-shimmer h-4 rounded w-3/4"></div>
                <div className="loading-shimmer h-4 rounded w-1/2"></div>
                <div className="loading-shimmer h-20 rounded"></div>
              </div>
            ) : jobDescription ? (
              <>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-lg text-primary mb-2">
                    {extractedData.role || "Job Position"}
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-4">
                    <div><strong>Company:</strong> AVAADA Energy</div>
                    <div><strong>Location:</strong> {extractedData.location || "TBD"}</div>
                    <div><strong>Experience:</strong> {extractedData.experience || "TBD"}</div>
                    <div><strong>Department:</strong> {extractedData.department || "TBD"}</div>
                  </div>
                </div>
                
                {formatJobDescription(jobDescription)}
                
                {extractedData.skills && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Key Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {extractedData.skills.split(',').map((skill, index) => (
                        <span key={index} className="px-2 py-1 bg-muted text-muted-foreground rounded-md text-xs">
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center justify-center h-32 text-muted-foreground">
                <p>No job description generated yet. Use the form on the left to get started.</p>
              </div>
            )}
          </div>
          
          {/* Edit Mode Toggle */}
          <div className="mt-6 pt-4 border-t border-border">
            <Button 
              data-testid="button-edit-mode"
              variant="secondary"
              className="w-full"
              onClick={() => setEditMode(!editMode)}
              disabled={!jobDescription || isLoading}
            >
              <Edit className="w-4 h-4 mr-2" />
              {editMode ? "View Mode" : "Edit Job Description"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
