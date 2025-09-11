import { Shield, Lock, Eye, Users, BookOpen, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SecurityFeatures = () => {
  const features = [
    {
      icon: Shield,
      title: "Zero-Knowledge Security",
      description: "Your passwords are encrypted on your device before being stored. We never see your data.",
      badge: "AES-256",
      gradient: "bg-gradient-primary"
    },
    {
      icon: Users,
      title: "Student Collaboration",
      description: "Securely share project credentials with classmates using time-limited access.",
      badge: "Group Work",
      gradient: "bg-gradient-security"
    },
    {
      icon: Eye,
      title: "Breach Monitoring",
      description: "Get alerted if your passwords appear in data breaches and learn how to respond.",
      badge: "Real-time",
      gradient: "bg-gradient-success"
    },
    {
      icon: Lock,
      title: "Multi-Factor Auth",
      description: "Add an extra layer of security with authenticator apps and backup codes.",
      badge: "2FA/MFA",
      gradient: "bg-gradient-primary"
    },
    {
      icon: BookOpen,
      title: "Security Education",
      description: "Interactive lessons on cybersecurity, phishing prevention, and digital privacy.",
      badge: "Learn",
      gradient: "bg-gradient-security"
    },
    {
      icon: Award,
      title: "Security Achievements",
      description: "Earn badges for good security practices and compete with friends.",
      badge: "Gamified",
      gradient: "bg-gradient-success"
    }
  ];

  return (
    <section id="features" className="py-20 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Security Features Built for{" "}
            <span className="bg-gradient-security bg-clip-text text-transparent">Students</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            More than just password storage. Learn cybersecurity while protecting your digital life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-0 shadow-card bg-gradient-card"
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl ${feature.gradient} shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Student-Specific Callout */}
        <div className="mt-16 text-center">
          <Card className="max-w-3xl mx-auto border-primary/20 bg-primary/5">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-primary">
                Why Students Need Specialized Password Security
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="font-medium mb-2">🎓 Academic Accounts</p>
                  <p className="text-muted-foreground">LMS, email, library, research databases</p>
                </div>
                <div>
                  <p className="font-medium mb-2">👥 Group Projects</p>
                  <p className="text-muted-foreground">Shared accounts for collaborative work</p>
                </div>
                <div>
                  <p className="font-medium mb-2">📚 Learning Focus</p>
                  <p className="text-muted-foreground">Security education integrated into daily use</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SecurityFeatures;