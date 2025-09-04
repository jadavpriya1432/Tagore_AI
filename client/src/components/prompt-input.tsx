import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Lightbulb, Info, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PromptInputProps {
  prompt: string;
  isLoading: boolean;
  onPromptChange: (prompt: string) => void;
  onSubmit: (prompt: string) => void;
}

export function PromptInput({ prompt, isLoading, onPromptChange, onSubmit }: PromptInputProps) {
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!prompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a job description prompt",
        variant: "destructive",
      });
      return;
    }
    onSubmit(prompt);
  };

  return (
    <div>
      <Card className="shadow-lg card-gradient border border-border">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Edit className="w-5 h-5 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Create Your JD</h2>
          </div>
          
          <p className="text-muted-foreground mb-4 text-sm">Describe the position you need to fill</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <Lightbulb className="w-4 h-4 text-amber-500 inline mr-2" />
                Job Requirements
              </label>
              <Textarea 
                data-testid="input-job-prompt"
                className="w-full h-32 resize-none"
                placeholder="E.g., Need Software Engineer for San Francisco with 3+ years experience in React and Node.js"
                value={prompt}
                onChange={(e) => onPromptChange(e.target.value)}
                disabled={isLoading}
              />
            </div>
            
            <div className="text-xs text-muted-foreground flex items-center space-x-2">
              <Info className="w-3 h-3" />
              <span>Be specific about role, location, and key requirements</span>
            </div>
            
            <Button 
              data-testid="button-generate-jd"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 transition-colors duration-200"
              onClick={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4 mr-2" />
                  Generate JD
                </>
              )}
            </Button>
            
            {isLoading && (
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Processing your request...</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
