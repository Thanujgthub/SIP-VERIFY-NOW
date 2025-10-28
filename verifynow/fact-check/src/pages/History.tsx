import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Navigation } from '@/components/Navigation';
import { VerdictBadge } from '@/components/ui/VerdictBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Clock, FileText, Link as LinkIcon, Image, Video, Eye } from 'lucide-react';
import { UserVerification } from '@/lib/types';

const History = () => {
  const [verifications, setVerifications] = useState<UserVerification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch user history
    const timer = setTimeout(() => {
      const mockHistory: UserVerification[] = [
        {
          id: '1',
          verdict: 'Verified',
          confidence: 92,
          summary: 'Breaking news article about climate change research verified through multiple academic sources',
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
          inputType: 'text'
        },
        {
          id: '2', 
          verdict: 'Fake',
          confidence: 88,
          summary: 'Social media image claiming to show recent event found to be from 2019',
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
          inputType: 'image'
        },
        {
          id: '3',
          verdict: 'Possibly Misleading',
          confidence: 67,
          summary: 'News website article with accurate facts but misleading headline and context',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
          inputType: 'link'
        },
        {
          id: '4',
          verdict: 'Verified', 
          confidence: 95,
          summary: 'Government press conference video confirmed authentic through official channels',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
          inputType: 'video'
        },
        {
          id: '5',
          verdict: 'Fake',
          confidence: 91,
          summary: 'Viral tweet containing false statistics debunked by fact-checkers',
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
          inputType: 'text'
        }
      ];
      
      setVerifications(mockHistory);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffHours < 24) {
      return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
    } else {
      return diffDays === 1 ? '1 day ago' : `${diffDays} days ago`;
    }
  };

  const getInputTypeIcon = (type: string) => {
    switch (type) {
      case 'text':
        return FileText;
      case 'link':
        return LinkIcon;
      case 'image':
        return Image;
      case 'video':
        return Video;
      default:
        return FileText;
    }
  };

  return (
    <AnimatedBackground>
      <Navigation />
      
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-text-primary mb-4 animate-fade-in-up">
              Verification History
            </h1>
            <p className="text-text-secondary text-lg animate-fade-in-up">
              View your recent fact-checking activities and results
            </p>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="glass-surface">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Skeleton className="w-12 h-12 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-24" />
                      </div>
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : verifications.length === 0 ? (
            <Card className="glass-surface text-center py-12">
              <CardContent>
                <div className="max-w-md mx-auto">
                  <div className="w-20 h-20 mx-auto mb-6 glass-surface rounded-2xl flex items-center justify-center">
                    <Clock className="h-10 w-10 text-text-muted" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    No Verifications Yet
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Start fact-checking content to see your verification history here.
                  </p>
                  <Link to="/">
                    <Button className="btn-hero">
                      Start Verifying
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {verifications.map((verification, index) => {
                const Icon = getInputTypeIcon(verification.inputType);
                
                return (
                  <Card 
                    key={verification.id} 
                    className="glass-surface-hover animate-slide-in-right"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 glass-surface rounded-xl">
                          <Icon className="h-6 w-6 text-signal-info" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <VerdictBadge verdict={verification.verdict} size="sm" />
                            <span className="text-sm text-text-secondary font-medium">
                              {verification.confidence}% confidence
                            </span>
                          </div>
                          
                          <p className="text-text-primary font-medium mb-2 line-clamp-2">
                            {verification.summary}
                          </p>
                          
                          <div className="flex items-center space-x-4 text-sm text-text-muted">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{formatDate(verification.createdAt)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Icon className="h-4 w-4" />
                              <span className="capitalize">{verification.inputType}</span>
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="btn-glass flex items-center space-x-2"
                          asChild
                        >
                          <Link to={`/verify/${verification.id}`}>
                            <Eye className="h-4 w-4" />
                            <span>View</span>
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </AnimatedBackground>
  );
};

export default History;