// src/pages/Auth.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { GoogleOAuthProvider, GoogleLogin, CredentialResponse } from '@react-oauth/google';

const GOOGLE_CLIENT_ID = "407576540373-abbhrpk9tvbf3essdtbei6bejq20rh0c.apps.googleusercontent.com";
const BACKEND_GOOGLE_LOGIN_URL = "http://localhost:5000/api/google-login";

interface User {
  id: string;
  email: string;
  name: string;
}

const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Google login success handler
  const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
    console.log('🔐 Google response:', credentialResponse);
    
    if (!credentialResponse.credential) {
      toast({ title: "Sign In Failed", description: "No credential received from Google", variant: "destructive" });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(BACKEND_GOOGLE_LOGIN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          credential: credentialResponse.credential  // ✅ Changed from id_token to credential
        }),
      });

      const data = await response.json();
      console.log("📨 Backend response:", data);

      if (response.ok && data.success) {
        localStorage.setItem('app_token', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        setUser(data.user);
        toast({ 
          title: "Login Successful", 
          description: `Welcome, ${data.user.name || data.user.email}!` 
        });
        navigate('/'); // redirect to home or verify page
      } else {
        toast({ 
          title: "Login Failed", 
          description: data.error || "Unknown error", 
          variant: "destructive" 
        });
      }
    } catch (error) {
      console.error("💥 Network error:", error);
      toast({ 
        title: "Login Failed", 
        description: "Network or server error", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLoginError = () => {
    toast({ 
      title: "Login Failed", 
      description: "Google Sign-In failed", 
      variant: "destructive" 
    });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('app_token');
    localStorage.removeItem('currentUser');
    toast({ 
      title: "Logged Out", 
      description: "You have been successfully logged out" 
    });
    navigate('/auth');
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-md mx-auto">
          {user ? (
            <Card className="glass-surface-hover animate-scale-in">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-xl text-text-primary">
                  Welcome, {user.name || user.email}!
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
                <p className="text-text-secondary">Signed in as:</p>
                <p className="text-text-primary font-medium">{user.email}</p>
                <Button onClick={handleLogout} className="w-full">Log Out</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="glass-surface-hover animate-scale-in">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-xl text-text-primary">Sign In with Google</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-center relative">
                <GoogleLogin
                  onSuccess={handleGoogleLoginSuccess}
                  onError={handleGoogleLoginError}
                  width="100%"
                  text="signin"
                />
                {loading && <p className="absolute right-4 top-2 text-sm text-text-secondary">Signing in...</p>}
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </GoogleOAuthProvider>
  );
};

export default Auth;