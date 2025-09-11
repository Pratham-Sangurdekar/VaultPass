import { Shield, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Navigation = () => {
  const location = useLocation();
  const [isSignedIn, setIsSignedIn] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/" },
    { name: "Generator", path: "/generator" },
    { name: "Vault", path: "/vault" },
    { name: "Security", path: "/security" },
    { name: "Profile", path: "/profile" }
  ];

  const handleSignIn = () => {
    setIsSignedIn(!isSignedIn);
  };

  const handleGetStarted = () => {
    // Navigate to dashboard or show onboarding
    window.location.href = "/";
  };

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-security bg-clip-text text-transparent">
              SecureVault
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-primary bg-primary/10"
                    : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            <Button variant="outline" size="sm" onClick={handleSignIn}>
              <User className="h-4 w-4 mr-2" />
              {isSignedIn ? "Sign Out" : "Sign In"}
            </Button>
            
            {!isSignedIn && (
              <Button size="sm" className="bg-gradient-primary hover:opacity-90" onClick={handleGetStarted}>
                Get Started
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;