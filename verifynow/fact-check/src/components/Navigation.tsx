//src/components/Navigation.tsx
import { Link, useLocation } from 'react-router-dom';
import { Shield, User, History, LogIn, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface NavigationProps {
  user?: {
    name?: string;
    email?: string;
    image?: string;
  } | null;
  onSignOut?: () => void;
}

export const Navigation = ({ user, onSignOut }: NavigationProps) => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass-surface border-b">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-2 rounded-xl glass-surface group-hover:glow-info transition-all duration-300">
              <Shield className="h-8 w-8 text-signal-info" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">VerifyNow</h1>
              <p className="text-sm text-text-secondary">Spot Fake News. Stay Informed.</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive('/') 
                  ? 'text-signal-info bg-signal-info/10' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-brand-glass'
              }`}
            >
              Verify
            </Link>
            <Link 
              to="/about" 
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive('/about') 
                  ? 'text-signal-info bg-signal-info/10' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-brand-glass'
              }`}
            >
              About
            </Link>
            {user && (
              <Link 
                to="/history" 
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive('/history') 
                    ? 'text-signal-info bg-signal-info/10' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-brand-glass'
                }`}
              >
                History
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full glass-surface">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.image || ''} alt={user.name || 'User'} />
                      <AvatarFallback className="bg-signal-info/20 text-signal-info">
                        {user.name?.charAt(0)?.toUpperCase() || <User className="h-5 w-5" />}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 glass-surface" align="end">
                  <div className="flex flex-col space-y-1 p-2">
                    <p className="text-sm font-medium text-text-primary">{user.name}</p>
                    <p className="text-xs text-text-muted">{user.email}</p>
                  </div>
                  <DropdownMenuItem asChild>
                    <Link to="/history" className="flex items-center space-x-2 cursor-pointer">
                      <History className="h-4 w-4" />
                      <span>History</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onSignOut} className="flex items-center space-x-2 cursor-pointer">
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/auth">
                <Button variant="default" className="btn-glass flex items-center space-x-2">
                  <LogIn className="h-4 w-4" />
                  <span>Sign In</span>
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};