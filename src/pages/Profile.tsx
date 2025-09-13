import { User, Settings, Shield, Bell, LogOut } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/use-toast";

const Profile = () => {
  const { session } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  // Settings state
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [biometricLogin, setBiometricLogin] = useState(false);
  const [autoLockVault, setAutoLockVault] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [breachMonitoring, setBreachMonitoring] = useState(true);
  const [learningReminders, setLearningReminders] = useState(false);
  const [autoSync, setAutoSync] = useState(true);

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        toast({
          title: "Error",
          description: "Failed to log out. Please try again.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Logged out",
          description: "You have been successfully logged out.",
        });
        navigate("/landing-page");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  const handleEditProfile = () => {
    toast({
      title: "Edit Profile",
      description: "Profile editing feature coming soon!",
    });
  };

  const handleChangePassword = () => {
    toast({
      title: "Change Password",
      description: "Password change feature coming soon!",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8">
        {/* Header */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                Profile & Settings
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Manage your account, security settings, and preferences
              </p>
            </div>
          </div>
        </section>

        {/* Profile Content */}
        <section className="pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Profile Info */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader className="text-center">
                    <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="h-12 w-12 text-white" />
                    </div>
                    <CardTitle>{session?.user?.email?.split('@')[0] || "User"}</CardTitle>
                    <CardDescription>{session?.user?.email || "user@example.com"}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Security Level</span>
                      <Badge variant="secondary">Advanced</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Member Since</span>
                      <span className="text-sm text-muted-foreground">
                        {session?.user?.created_at ? new Date(session.user.created_at).toLocaleDateString() : "Jan 2024"}
                      </span>
                    </div>
                    <Button className="w-full" onClick={handleEditProfile}>Edit Profile</Button>
                    <Button 
                      variant="destructive" 
                      className="w-full" 
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Settings */}
              <div className="lg:col-span-2 space-y-6">
                {/* Security Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Security Settings
                    </CardTitle>
                    <CardDescription>
                      Manage your account security and authentication
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                      </div>
                      <Switch 
                        checked={twoFactorAuth}
                        onCheckedChange={setTwoFactorAuth}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Biometric Login</p>
                        <p className="text-sm text-muted-foreground">Use fingerprint or face unlock</p>
                      </div>
                      <Switch 
                        checked={biometricLogin}
                        onCheckedChange={setBiometricLogin}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Auto-lock Vault</p>
                        <p className="text-sm text-muted-foreground">Lock after 15 minutes of inactivity</p>
                      </div>
                      <Switch 
                        checked={autoLockVault}
                        onCheckedChange={setAutoLockVault}
                      />
                    </div>
                    <Button variant="outline" onClick={handleChangePassword}>Change Master Password</Button>
                  </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Notifications
                    </CardTitle>
                    <CardDescription>
                      Choose what notifications you want to receive
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Security Alerts</p>
                        <p className="text-sm text-muted-foreground">Get notified about security issues</p>
                      </div>
                      <Switch 
                        checked={securityAlerts}
                        onCheckedChange={setSecurityAlerts}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Breach Monitoring</p>
                        <p className="text-sm text-muted-foreground">Alerts when passwords appear in breaches</p>
                      </div>
                      <Switch 
                        checked={breachMonitoring}
                        onCheckedChange={setBreachMonitoring}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Learning Reminders</p>
                        <p className="text-sm text-muted-foreground">Weekly security tips and lessons</p>
                      </div>
                      <Switch 
                        checked={learningReminders}
                        onCheckedChange={setLearningReminders}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* App Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5" />
                      App Settings
                    </CardTitle>
                    <CardDescription>
                      Customize your SecureVault experience
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Dark Mode</p>
                        <p className="text-sm text-muted-foreground">Use dark theme</p>
                      </div>
                      <Switch 
                        checked={theme === "dark"}
                        onCheckedChange={toggleTheme}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Auto-sync</p>
                        <p className="text-sm text-muted-foreground">Sync across all devices</p>
                      </div>
                      <Switch 
                        checked={autoSync}
                        onCheckedChange={setAutoSync}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Profile;