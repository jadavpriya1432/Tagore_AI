import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Sliders, RefreshCw } from "lucide-react";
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
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Sliders className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Structured Fields</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Role</label>
              <Input 
                data-testid="input-role"
                type="text" 
                placeholder="e.g., Software Engineer"
                value={extractedData.role || ""}
                onChange={(e) => onChange("role", e.target.value)}
                disabled={isLoading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Experience</label>
              <Select value={extractedData.experience || ""} onValueChange={(value) => onChange("experience", value)}>
                <SelectTrigger data-testid="select-experience" disabled={isLoading}>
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
              <label className="block text-sm font-medium text-foreground mb-2">Location</label>
              <Input 
                data-testid="input-location"
                type="text" 
                placeholder="e.g., San Francisco, CA"
                value={extractedData.location || ""}
                onChange={(e) => onChange("location", e.target.value)}
                disabled={isLoading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Qualification</label>
              <Input 
                data-testid="input-qualification"
                type="text" 
                placeholder="e.g., Bachelor's in Engineering"
                value={extractedData.qualification || ""}
                onChange={(e) => onChange("qualification", e.target.value)}
                disabled={isLoading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Skills</label>
              <Textarea 
                data-testid="textarea-skills"
                className="h-20 resize-none"
                placeholder="e.g., React, Node.js, MongoDB"
                value={extractedData.skills || ""}
                onChange={(e) => onChange("skills", e.target.value)}
                disabled={isLoading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Department</label>
              <Select value={extractedData.department || ""} onValueChange={(value) => onChange("department", value)}>
                <SelectTrigger data-testid="select-department" disabled={isLoading}>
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
            
            <div className="pt-2">
              <Button 
                data-testid="button-update-fields"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-4 transition-colors duration-200"
                onClick={onUpdate}
                disabled={isLoading}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Update JD
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
