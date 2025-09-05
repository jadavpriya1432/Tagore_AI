import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Lightbulb, Info, Loader2, SquarePen } from "lucide-react";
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
    <div className="h-full">
      <Card className="shadow-lg bg-white border border-gray-200 h-full overflow-hidden">
        <CardContent className="p-0 h-full flex flex-col">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4 rounded-t-lg">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center">
                <SquarePen className="w-3 h-3 text-gray-600" />
              </div>
              <h2 className="text-base font-semibold text-gray-800">Create Your JD</h2>
            </div>
            <p className="text-gray-600 text-xs">Describe the position you need to fill</p>
          </div>

          {/* Body */}
          <div className="p-4 h-[300px] flex flex-col overflow-hidden">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              <Lightbulb className="w-3 h-3 text-amber-500 inline mr-2" />
              Job Requirements
            </label>

            {/* Fixed scrollable textarea */}
            <Textarea
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm resize-none 
                         overflow-y-auto ring-offset-background placeholder:text-muted-foreground 
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 
                         focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              data-testid="input-job-prompt"
              placeholder="E.g., Need solar EPC engineer for Rajasthan site"
              value={prompt}
              onChange={(e) => onPromptChange(e.target.value)}
              disabled={isLoading}
            />

            {/* Button */}
            <div className="mt-3">
              <Button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ring-offset-background
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 
                           focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 
                           [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 
                           bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600
                           text-white font-medium py-1 px-4 transition-colors duration-200 text-sm h-10 w-full"
                data-testid="button-generate-jd"
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <SquarePen className="w-3 h-3 mr-2" />
                    Generate JD
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
