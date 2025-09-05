import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Sliders, RefreshCw, SquarePen, Loader2 } from "lucide-react";
import { ExtractedData } from "@/lib/api";

interface StructuredFieldsProps {
  extractedData: ExtractedData;
  isLoading: boolean;
  onChange: (field: keyof ExtractedData, value: string) => void;
  onUpdate: () => void;
}

export function StructuredFields({ extractedData, isLoading, onChange, onUpdate }: StructuredFieldsProps) {
  return (
         <div>
       <Card className="shadow-lg border border-border">
         <CardContent className="p-0">
                     {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4 rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center">
                <Sliders className="w-3 h-3 text-gray-600" />
              </div>
              <h2 className="text-base font-semibold text-gray-800">Structured Fields</h2>
            </div>
          </div>
           
           {/* White Content Area */}
           <div className="p-3">
             <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Role</label>
                <Input 
                  data-testid="input-role"
                  type="text" 
                  placeholder="e.g., Software Engineer"
                  value={extractedData.role || ""}
                  onChange={(e) => onChange("role", e.target.value)}
                  disabled={isLoading}
                  className="h-8 text-sm"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Experience</label>
                <Select value={extractedData.experience || ""} onValueChange={(value) => onChange("experience", value)}>
                  <SelectTrigger data-testid="select-experience" disabled={isLoading} className="h-8 text-sm">
                    <SelectValue placeholder="Select experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1">0-1 years</SelectItem>
                    <SelectItem value="2-3">2-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                    <SelectItem value="10+">10+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Location</label>
                <Input 
                  data-testid="input-location"
                  type="text" 
                  placeholder="e.g., San Francisco, CA"
                  value={extractedData.location || ""}
                  onChange={(e) => onChange("location", e.target.value)}
                  disabled={isLoading}
                  className="h-8 text-sm"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Qualification</label>
                <Input 
                  data-testid="input-qualification"
                  type="text" 
                  placeholder="e.g., Bachelor's in Engineering"
                  value={extractedData.qualification || ""}
                  onChange={(e) => onChange("qualification", e.target.value)}
                  disabled={isLoading}
                  className="h-8 text-sm"
                />
              </div>
              
              <div className="col-span-2">
                <label className="block text-xs font-medium text-foreground mb-1">Skills</label>
                <Textarea 
                  data-testid="textarea-skills"
                  className="h-12 resize-none text-sm"
                  placeholder="e.g., React, Node.js, MongoDB"
                  value={extractedData.skills || ""}
                  onChange={(e) => onChange("skills", e.target.value)}
                  disabled={isLoading}
                />
              </div>
              
              <div className="col-span-2">
                <label className="block text-xs font-medium text-foreground mb-1">Department</label>
                <Select value={extractedData.department || ""} onValueChange={(value) => onChange("department", value)}>
                  <SelectTrigger data-testid="select-department" disabled={isLoading} className="h-8 text-sm">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="HR">Human Resources</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="IT">Information Technology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="col-span-2 pt-1">
                <Button 
                  data-testid="button-update-fields"
                  className="h-10 w-full 
               bg-gradient-to-r from-blue-500 to-green-500 
               hover:from-blue-600 hover:to-green-600 
               text-white font-medium py-1 px-4 
               transition-colors duration-200 text-sm"
                  onClick={onUpdate}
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
                      Update JD
                    </>
                  )}
                </Button>
              </div>
           </div>
         </div>
         </CardContent>
       </Card>
     </div>
  );
}
