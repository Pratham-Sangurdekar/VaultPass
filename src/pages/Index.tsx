import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import SecurityFeatures from "@/components/SecurityFeatures";
import PasswordGenerator from "@/components/PasswordGenerator";
import PasswordVault from "@/components/PasswordVault";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <SecurityFeatures />
        
        {/* Interactive Password Generator Section */}
        <section id="generator" className="py-20 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Generate Secure Passwords
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Create strong, unique passwords with our advanced generator
              </p>
            </div>
            <PasswordGenerator />
          </div>
        </section>

        <PasswordVault />

        {/* Educational CTA Section */}
        <section id="education" className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Learn While You Protect
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              SecureVault isn't just a password manager - it's your cybersecurity education platform. 
              Learn best practices, earn security badges, and compete with friends while keeping your accounts safe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
                Start Learning Security
              </button>
              <button className="border border-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                View Security Tips
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">SecureVault</h3>
              <p className="text-sm opacity-80">
                The secure password manager built specifically for students.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Password Generator</li>
                <li>Secure Storage</li>
                <li>Group Sharing</li>
                <li>Security Education</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Security</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Zero-Knowledge</li>
                <li>AES-256 Encryption</li>
                <li>Multi-Factor Auth</li>
                <li>Breach Monitoring</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Security Guides</li>
                <li>Student Resources</li>
                <li>Contact Support</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 SecureVault. Built for students, by security experts.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;