import { useState } from "react";
import { Search, Plus, Globe, GraduationCap, CreditCard, Users, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PasswordVault = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "academic", label: "Academic", icon: GraduationCap, count: 8, color: "bg-gradient-primary" },
    { id: "social", label: "Social Media", icon: Users, count: 5, color: "bg-gradient-security" },
    { id: "financial", label: "Banking", icon: CreditCard, count: 3, color: "bg-gradient-success" },
    { id: "general", label: "General", icon: Globe, count: 12, color: "bg-gradient-primary" }
  ];

  const mockPasswords = [
    {
      id: 1,
      title: "University Portal",
      username: "student@university.edu",
      category: "academic",
      lastUsed: "2 hours ago",
      strength: "strong",
      isFavorite: true,
      url: "portal.university.edu"
    },
    {
      id: 2,
      title: "Blackboard LMS",
      username: "john.student",
      category: "academic",
      lastUsed: "1 day ago",
      strength: "medium",
      isFavorite: false,
      url: "blackboard.university.edu"
    },
    {
      id: 3,
      title: "Student Banking",
      username: "john.doe@email.com",
      category: "financial",
      lastUsed: "3 days ago",
      strength: "strong",
      isFavorite: true,
      url: "studentbanking.com"
    },
    {
      id: 4,
      title: "Research Database",
      username: "j.student",
      category: "academic",
      lastUsed: "5 days ago",
      strength: "weak",
      isFavorite: false,
      url: "jstor.org"
    }
  ];

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case "strong": return "text-success";
      case "medium": return "text-warning";
      case "weak": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const filteredPasswords = mockPasswords.filter(password =>
    password.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    password.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    password.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Your Secure <span className="bg-gradient-security bg-clip-text text-transparent">Password Vault</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Organize your accounts by category and monitor security health
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="shadow-elevated">
            <CardHeader className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle>Password Manager</CardTitle>
                  <CardDescription>Manage and monitor all your secure accounts</CardDescription>
                </div>
                <Button className="bg-gradient-primary hover:opacity-90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Password
                </Button>
              </div>
              
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search your passwords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>

            <CardContent>
              <Tabs defaultValue="all" className="space-y-6">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="all">All ({mockPasswords.length})</TabsTrigger>
                  {categories.map(category => {
                    const Icon = category.icon;
                    return (
                      <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-1">
                        <Icon className="h-4 w-4" />
                        {category.label} ({category.count})
                      </TabsTrigger>
                    );
                  })}
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                  {/* Security Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <Card className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-2xl font-bold text-success">85%</p>
                          <p className="text-sm text-muted-foreground">Security Score</p>
                        </div>
                        <div className="h-2 w-16 bg-muted rounded-full">
                          <div className="h-2 w-14 bg-gradient-success rounded-full"></div>
                        </div>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">24</p>
                        <p className="text-sm text-muted-foreground">Strong Passwords</p>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-warning">3</p>
                        <p className="text-sm text-muted-foreground">Need Updates</p>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-destructive">0</p>
                        <p className="text-sm text-muted-foreground">Breached</p>
                      </div>
                    </Card>
                  </div>

                  {/* Password List */}
                  <div className="space-y-3">
                    {filteredPasswords.map((password) => (
                      <Card key={password.id} className="p-4 hover:shadow-card transition-shadow cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                              <Globe className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h3 className="font-medium">{password.title}</h3>
                                {password.isFavorite && <Star className="h-4 w-4 text-warning fill-current" />}
                              </div>
                              <p className="text-sm text-muted-foreground">{password.username}</p>
                              <p className="text-xs text-muted-foreground">{password.url}</p>
                            </div>
                          </div>
                          <div className="text-right space-y-1">
                            <Badge 
                              variant="secondary" 
                              className={`${getStrengthColor(password.strength)} capitalize`}
                            >
                              {password.strength}
                            </Badge>
                            <p className="text-xs text-muted-foreground">Used {password.lastUsed}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Category tabs would filter the passwords by category */}
                {categories.map(category => (
                  <TabsContent key={category.id} value={category.id}>
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        Passwords in {category.label} category would be shown here
                      </p>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Need Backend Notice */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto border-warning/20 bg-warning/5">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-2 text-warning">🔗 Connect to Supabase</h3>
              <p className="text-sm text-muted-foreground">
                To store and sync your passwords securely across devices, connect this app to Supabase 
                using the native integration. This enables user authentication, encrypted storage, and real-time sync.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PasswordVault;