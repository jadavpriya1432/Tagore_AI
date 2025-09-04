import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, FileText, MapPin, Users, ArrowLeft } from "lucide-react";
import { getJobHistory } from "@/lib/api";
import { useLocation } from "wouter";

export default function History() {
  const [, setLocation] = useLocation();
  
  const { data: jobHistory, isLoading, error } = useQuery({
    queryKey: ['/api/jd/history'],
    queryFn: getJobHistory,
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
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
                <h1 className="text-2xl font-bold text-white">Tagore AI</h1>
              </div>
              <Button 
                variant="ghost" 
                className="text-white hover:bg-white/10"
                onClick={() => setLocation('/')}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Creator
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="loading-shimmer h-32 rounded"></Card>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Failed to load job history</p>
          <Button onClick={() => setLocation('/')} className="mt-4">
            Back to Creator
          </Button>
        </div>
      </div>
    );
  }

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
                <h1 className="text-2xl font-bold text-white">Tagore AI - History</h1>
                <p className="text-white/70 text-xs">AI-Powered Job Description Creator</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="text-white hover:bg-white/10"
              onClick={() => setLocation('/')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Creator
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Job Description History</h2>
          <p className="text-muted-foreground">All your created job descriptions</p>
        </div>

        {!jobHistory || jobHistory.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No job descriptions yet</h3>
              <p className="text-muted-foreground mb-4">Start creating your first job description</p>
              <Button onClick={() => setLocation('/')}>
                Create New JD
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {jobHistory.map((jd: any) => (
              <Card key={jd.id} className="shadow-lg border border-border hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {jd.extractedData?.role || "Job Position"}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                        {jd.prompt}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {jd.extractedData?.location && (
                          <Badge variant="secondary" className="text-xs">
                            <MapPin className="w-3 h-3 mr-1" />
                            {jd.extractedData.location}
                          </Badge>
                        )}
                        {jd.extractedData?.experience && (
                          <Badge variant="secondary" className="text-xs">
                            <Users className="w-3 h-3 mr-1" />
                            {jd.extractedData.experience} years
                          </Badge>
                        )}
                        {jd.extractedData?.department && (
                          <Badge variant="secondary" className="text-xs">
                            {jd.extractedData.department}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-right text-xs text-muted-foreground flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(jd.createdAt)}
                    </div>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <div className="text-sm text-muted-foreground line-clamp-3">
                      {jd.generatedJd.substring(0, 200)}...
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-3"
                      onClick={() => {
                        // You could add functionality to view/edit this JD
                        navigator.clipboard.writeText(jd.generatedJd);
                      }}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Copy JD
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}