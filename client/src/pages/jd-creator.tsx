import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { PromptInput } from "@/components/prompt-input";
import { StructuredFields } from "@/components/structured-fields";
import { GeneratedJd } from "@/components/generated-jd";
import { useToast } from "@/hooks/use-toast";
import { processPrompt, generateFromFields, ExtractedData } from "@/lib/api";
import { Users } from "lucide-react";
import { useLocation } from "wouter";

export default function JdCreator() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [prompt, setPrompt] = useState("");
  const [extractedData, setExtractedData] = useState<ExtractedData>({});
  const [jobDescription, setJobDescription] = useState("");

  const processPromptMutation = useMutation({
    mutationFn: processPrompt,
    onSuccess: (data) => {
      setExtractedData(data.extractedData);
      setJobDescription(data.jobDescription);
      setPrompt(data.regeneratedPrompt);
      toast({
        title: "Success",
        description: "Job description generated successfully!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to process prompt",
        variant: "destructive",
      });
    },
  });

  const generateFromFieldsMutation = useMutation({
    mutationFn: generateFromFields,
    onSuccess: (data) => {
      setJobDescription(data.jobDescription);
      setPrompt(data.regeneratedPrompt);
      toast({
        title: "Success",
        description: "Job description updated from fields!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate from fields",
        variant: "destructive",
      });
    },
  });

  const handlePromptSubmit = (promptText: string) => {
    processPromptMutation.mutate(promptText);
  };

  const handleFieldChange = (field: keyof ExtractedData, value: string) => {
    setExtractedData(prev => ({ ...prev, [field]: value }));
  };

  const handleFieldsUpdate = () => {
    generateFromFieldsMutation.mutate(extractedData);
  };

  const isLoading = processPromptMutation.isPending || generateFromFieldsMutation.isPending;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-bg shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <img 
                src="/attached_assets/image_1756977060722.png" 
                alt="AVAADA Logo" 
                className="h-8 w-auto" 
              />
              <div className="h-8 w-px bg-white/30"></div>
              <div>
                <h1 className="text-2xl font-bold text-white">Tagore AI</h1>
                <p className="text-white/70 text-xs">AI-Powered Job Description Creator</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                className="text-white/80 text-sm hover:text-white transition-colors"
                onClick={() => setLocation('/history')}
              >
                History
              </button>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Create Your JD + Structured Fields */}
          <div className="space-y-6">
            <PromptInput
              prompt={prompt}
              isLoading={isLoading}
              onPromptChange={setPrompt}
              onSubmit={handlePromptSubmit}
            />
            
            <StructuredFields
              extractedData={extractedData}
              isLoading={isLoading}
              onChange={handleFieldChange}
              onUpdate={handleFieldsUpdate}
            />
          </div>
          
          {/* Right Column - Generated JD */}
          <GeneratedJd
            jobDescription={jobDescription}
            extractedData={extractedData}
            isLoading={isLoading}
          />
        </div>
      </main>
    </div>
  );
}
