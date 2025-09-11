import { Shield, Lock, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-security.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-accent/20 to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
              <Shield className="h-4 w-4" />
              <span>Zero-Knowledge Security</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Secure Password Manager for{" "}
              <span className="bg-gradient-security bg-clip-text text-transparent">
                Students
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Keep your academic accounts safe while learning cybersecurity best practices. 
              Built specifically for students with educational tools and group collaboration features.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-glow">
                Start Securing Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                <GraduationCap className="mr-2 h-5 w-5" />
                Learn Security
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <Lock className="h-5 w-5 text-success" />
                <span className="text-sm text-muted-foreground">AES-256 Encrypted</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-success" />
                <span className="text-sm text-muted-foreground">Zero-Knowledge</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded-3xl blur-3xl transform rotate-6"></div>
            <img
              src={heroImage}
              alt="Secure password management interface"
              className="relative rounded-3xl shadow-elevated w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;