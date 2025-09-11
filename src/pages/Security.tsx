import SecurityFeatures from "@/components/SecurityFeatures";
import SecurityGameHub from "@/components/SecurityGameHub";
import { Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Security = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8">
        {/* Header */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                Security Center
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Learn about security, monitor your accounts, and improve your digital safety
              </p>
            </div>
          </div>
        </section>

        {/* Security Dashboard */}
        <section className="pb-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="border-success/20 bg-success/5">
                <CardContent className="p-6 text-center">
                  <CheckCircle className="h-8 w-8 text-success mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Strong Passwords</h3>
                  <p className="text-2xl font-bold text-success">21</p>
                </CardContent>
              </Card>
              <Card className="border-warning/20 bg-warning/5">
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="h-8 w-8 text-warning mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Needs Attention</h3>
                  <p className="text-2xl font-bold text-warning">3</p>
                </CardContent>
              </Card>
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6 text-center">
                  <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Security Score</h3>
                  <p className="text-2xl font-bold text-primary">85%</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Security Features */}
        <SecurityFeatures />

        {/* Gamified Learning Hub */}
        <SecurityGameHub />

        {/* Educational CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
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
    </div>
  );
};

export default Security;