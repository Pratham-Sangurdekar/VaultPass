import { Shield, Lock, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import landingImage from "@/assets/landing-page.png"; // Your new landing page image
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CometCard } from "@/components/ui/comet-card";


const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-accent/20 to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div className="space-y-8">
        <h1 className="relative z-10 mx-auto max-w-4xl text-left text-2xl font-bold text-red-900 md:text-4xl lg:text-7xl dark:text-slate-300">
          {"VaultPass - Security that clicks"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                Keep your academic accounts safe while learning cybersecurity best practices.
                Built for students with collaborative and educational tools.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-primary hover:opacity-90 shadow-glow"
                  onClick={() => navigate("/auth")}
                >
                  Sign In / Sign Up
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate("/auth")}
                >
                  <GraduationCap className="mr-2 h-5 w-5" />
                  Learn More
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-success" />
                  <span className="text-l text-muted-foreground">AES-256 Encrypted</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-success" />
                  <span className="text-l text-muted-foreground">Zero-Knowledge</span>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded-3xl blur-3xl transform rotate-6"></div>
              <img
                src={landingImage}
                alt="Landing page hero"
                className="relative rounded-3xl shadow-elevated w-full h-auto"
              />
            </div>

          </div>
          
        </div>
      </section>
      <Footer />
    </main>
    
      
  );
  
};

export default LandingPage;
