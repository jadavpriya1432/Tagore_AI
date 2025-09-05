import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { PromptInput } from "@/components/prompt-input";
import { StructuredFields } from "@/components/structured-fields";
import { GeneratedJd } from "@/components/generated-jd";
import { useToast } from "@/hooks/use-toast";
import { processPrompt, generateFromFields, ExtractedData } from "@/lib/api";
import { Users, SquarePen } from "lucide-react";
import { useLocation } from "wouter";

export default function JdCreator() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [prompt, setPrompt] = useState("");
  const [extractedData, setExtractedData] = useState<ExtractedData>({});
  const [jobDescription, setJobDescription] = useState("");
  const [inputMethod, setInputMethod] = useState<'natural' | 'structured'>('natural');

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
    <div className="min-h-screen">
      {/* Header */}
      <header className="gradient-bg shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div 
                className="h-20 w-20 bg-transparent"
                style={{
                  backgroundImage: 'url(/attached_assets/image_1756978418998.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center'
                }}
              />
              <div className="h-8 w-px bg-gray-300"></div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">Tagore AI</h1>
                <p className="text-muted-foreground text-xs font-extrabold">AI-Powered Job Description Creator</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <button 
                className="text-muted-foreground text-base font-extrabold hover:text-gray-600 transition-colors"
                onClick={() => setLocation('/history')}
              >
                History
              </button>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 h-[calc(100vh-64px)] min-h-[600px] overflow-y-auto">
        <div className="h-full">
          {/* Layout: Left side stacked, Right side full height */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            {/* Left side - Tabbed input box */}
            <div className="h-full">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col">
                {/* Header with Tabs */}
                <div className="bg-white border-b border-gray-200 px-6 py-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <SquarePen className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Create Job Description</h3>
                      <p className="text-sm text-gray-600">Choose your input method</p>
                    </div>
                  </div>
                  
                  {/* Tab Navigation */}
                  <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    <button
                      onClick={() => setInputMethod('natural')}
                      className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        inputMethod === 'natural'
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Natural Language
                    </button>
                    <button
                      onClick={() => setInputMethod('structured')}
                      className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        inputMethod === 'structured'
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Structured Form
                    </button>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {inputMethod === 'natural' ? (
                    /* Natural Language Tab */
                    <div className="flex-1 flex flex-col space-y-4">
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-gray-700">Job Requirements</label>
                        <textarea
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          placeholder="E.g., Need solar EPC engineer for Rajasthan site."
                          className="w-full h-40 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        />
                      </div>
                      <button
                        onClick={handlePromptSubmit}
                        disabled={isLoading || !prompt.trim()}
                        className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                      >
                        {isLoading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Generating...</span>
                          </>
                        ) : (
                          <>
                            <SquarePen className="w-4 h-4" />
                            <span>Generate JD</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    /* Structured Form Tab */
                    <div className="flex-1 flex flex-col space-y-6">
          <div className="space-y-6">
                        {/* Basic Information */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-2">Basic Information</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Job Title</label>
                              <input
                                type="text"
                                value={extractedData?.role || ''}
                                onChange={(e) => handleFieldChange('role', e.target.value)}
                                placeholder="e.g., Software Engineer"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Experience Level</label>
                              <select
                                value={extractedData?.experience || ''}
                                onChange={(e) => handleFieldChange('experience', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select experience level</option>
                                <option value="Entry Level (0-1 years)">Entry Level (0-1 years)</option>
                                <option value="Junior (1-3 years)">Junior (1-3 years)</option>
                                <option value="Mid-Level (3-5 years)">Mid-Level (3-5 years)</option>
                                <option value="Senior (5-10 years)">Senior (5-10 years)</option>
                                <option value="Lead/Principal (10+ years)">Lead/Principal (10+ years)</option>
                              </select>
                            </div>
                            
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Location</label>
                              <input
                                type="text"
                                value={extractedData?.location || ''}
                                onChange={(e) => handleFieldChange('location', e.target.value)}
                                placeholder="e.g., San Francisco, CA"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Employment Type</label>
                              <select
                                value={extractedData?.employmentType || ''}
                                onChange={(e) => handleFieldChange('employmentType', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select type</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Freelance">Freelance</option>
                                <option value="Internship">Internship</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* Education & Skills */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-2">Education & Skills</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Education Level</label>
                              <select
                                value={extractedData?.qualification || ''}
                                onChange={(e) => handleFieldChange('qualification', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select education level</option>
                                <option value="High School">High School</option>
                                <option value="Associate Degree">Associate Degree</option>
                                <option value="Bachelor's Degree">Bachelor's Degree</option>
                                <option value="Master's Degree">Master's Degree</option>
                                <option value="PhD">PhD</option>
                                <option value="Professional Certification">Professional Certification</option>
                              </select>
                            </div>
                            
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Field of Study</label>
                              <input
                                type="text"
                                value={extractedData?.fieldOfStudy || ''}
                                onChange={(e) => handleFieldChange('fieldOfStudy', e.target.value)}
                                placeholder="e.g., Computer Science, Engineering"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            
                            <div className="space-y-2 col-span-2">
                              <label className="text-sm font-medium text-gray-700">Required Skills</label>
                              <input
                                type="text"
                                value={extractedData?.skills || ''}
                                onChange={(e) => handleFieldChange('skills', e.target.value)}
                                placeholder="e.g., JavaScript, React, Node.js, Python"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Compensation & Benefits */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-2">Compensation & Benefits</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Salary Range</label>
                              <input
                                type="text"
                                value={extractedData?.salaryRange || ''}
                                onChange={(e) => handleFieldChange('salaryRange', e.target.value)}
                                placeholder="e.g., $80,000 - $120,000"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Work Arrangement</label>
                              <select
                                value={extractedData?.workArrangement || ''}
                                onChange={(e) => handleFieldChange('workArrangement', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select arrangement</option>
                                <option value="On-site">On-site</option>
                                <option value="Remote">Remote</option>
                                <option value="Hybrid">Hybrid</option>
                                <option value="Flexible">Flexible</option>
                              </select>
                            </div>
                            
                            <div className="space-y-2 col-span-2">
                              <label className="text-sm font-medium text-gray-700">Benefits</label>
                              <input
                                type="text"
                                value={extractedData?.benefits || ''}
                                onChange={(e) => handleFieldChange('benefits', e.target.value)}
                                placeholder="e.g., Health insurance, 401k, PTO, Stock options"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Additional Requirements */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-2">Additional Requirements</h4>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Key Responsibilities</label>
                              <textarea
                                value={extractedData?.responsibilities || ''}
                                onChange={(e) => handleFieldChange('responsibilities', e.target.value)}
                                placeholder="Describe main job responsibilities..."
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent h-20 resize-none"
            />
          </div>
          
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Company/Industry</label>
                              <input
                                type="text"
                                value={extractedData?.company || ''}
                                onChange={(e) => handleFieldChange('company', e.target.value)}
                                placeholder="e.g., Tech startup, Healthcare, Finance"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={handleFieldsUpdate}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                      >
                        {isLoading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Updating...</span>
                          </>
                        ) : (
                          <>
                            <SquarePen className="w-4 h-4" />
                            <span>Update JD</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Right side - Generated JD spanning full height */}
            <div className="h-full">
          <GeneratedJd
            jobDescription={jobDescription}
            extractedData={extractedData}
            isLoading={isLoading}
          />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
