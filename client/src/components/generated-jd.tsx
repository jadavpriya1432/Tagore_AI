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

  const handleDownload = () => {
    const filename = `job-description-${extractedData.role?.toLowerCase().replace(/\s+/g, '-') || 'untitled'}`;
    
    // Always download as text file
    downloadAsText(jobDescription, `${filename}.txt`);
    
    toast({
      title: "Download Complete",
      description: `Job description downloaded as text file! You can open it in any text editor or word processor.`,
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
    <div className="h-full">
      <Card className="shadow-lg bg-white border border-gray-200 h-full">
        <CardContent className="p-0 flex flex-col h-full">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-gray-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-800">Generated Job Description</h2>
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
              
              <Button 
                data-testid="button-download"
                variant="ghost"
                size="sm"
                disabled={!jobDescription || isLoading}
                className="p-2 hover:bg-muted flex items-center gap-1"
                title="Download as text file"
                onClick={handleDownload}
              >
                <Download className="w-4 h-4" />
                <span className="text-xs font-medium">Download</span>
              </Button>
              </div>
            </div>
          </div>
          
          {/* White Content Area */}
          <div className="p-4 flex-1 flex flex-col">
          
            {/* JD Content */}
            <div data-testid="jd-content" className="space-y-4 text-sm flex-1 overflow-y-auto">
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
              variant="default"
              className="h-10 w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-medium py-1 px-4 transition-colors duration-200 text-sm disabled:opacity-100"
              onClick={() => setEditMode(!editMode)}
              disabled={!jobDescription || isLoading}
            >
              <Edit className="w-3 h-3 mr-2" />
              {editMode ? "View Mode" : "Edit Job Description"}
            </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
