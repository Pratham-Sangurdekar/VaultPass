import { useState, useMemo } from "react";
import { 
  Search, 
  Plus, 
  Globe, 
  GraduationCap, 
  CreditCard, 
  Users, 
  Star,
  Download,
  Upload,
  RefreshCw,
  Briefcase,
  ShoppingBag,
  Film
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PasswordDialog } from "./PasswordDialog";
import { PasswordEntry } from "./PasswordEntry";
import { usePasswords } from "@/hooks/usePasswords";
import { useToast } from "@/hooks/use-toast";

const PasswordVault = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const { passwords, loading, stats, fetchPasswords, getPasswordsByCategory, searchPasswords, exportPasswords } = usePasswords();
  const { toast } = useToast();

  const categories = [
    { id: "academic", label: "Academic", icon: GraduationCap, color: "bg-gradient-primary" },
    { id: "social", label: "Social Media", icon: Users, color: "bg-gradient-security" },
    { id: "financial", label: "Banking", icon: CreditCard, color: "bg-gradient-success" },
    { id: "work", label: "Work", icon: Briefcase, color: "bg-gradient-primary" },
    { id: "shopping", label: "Shopping", icon: ShoppingBag, color: "bg-gradient-security" },
    { id: "entertainment", label: "Entertainment", icon: Film, color: "bg-gradient-success" },
    { id: "general", label: "General", icon: Globe, color: "bg-gradient-primary" },
    { id: "favorites", label: "Favorites", icon: Star, color: "bg-gradient-primary" }
  ];

  const getCategoryCount = (categoryId: string): number => {
    if (categoryId === 'favorites') return stats.favorites;
    if (categoryId === 'all') return stats.total;
    return passwords.filter(p => p.category === categoryId).length;
  };

  const filteredPasswords = useMemo(() => {
    let result = getPasswordsByCategory(activeTab);
    if (searchTerm.trim()) {
      result = searchPasswords(searchTerm);
    }
    return result;
  }, [activeTab, searchTerm, getPasswordsByCategory, searchPasswords]);

  const calculateSecurityScore = (): number => {
    if (stats.total === 0) return 100;
    const strongPercentage = (stats.strong / stats.total) * 60;
    const mediumPercentage = (stats.medium / stats.total) * 30;
    const weakPenalty = (stats.weak / stats.total) * 20;
    const breachPenalty = (stats.breached / stats.total) * 30;
    
    return Math.max(0, Math.min(100, strongPercentage + mediumPercentage - weakPenalty - breachPenalty));
  };

  const handleImport = () => {
    toast({
      title: "Import feature",
      description: "Import functionality would be implemented here",
    });
  };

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
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div>
                  <CardTitle>Password Manager</CardTitle>
                  <CardDescription>
                    {loading ? "Loading passwords..." : `Manage and monitor your ${stats.total} secure accounts`}
                  </CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleImport}
                    className="flex items-center gap-2"
                  >
                    <Upload className="h-4 w-4" />
                    Import
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={exportPasswords}
                    disabled={stats.total === 0}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Export
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={fetchPasswords}
                    disabled={loading}
                    className="flex items-center gap-2"
                  >
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                  </Button>
                  <PasswordDialog onSuccess={fetchPasswords}>
                    <Button className="bg-gradient-primary hover:opacity-90">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Password
                    </Button>
                  </PasswordDialog>
                </div>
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
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <div className="overflow-x-auto">
                  <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
                    <TabsTrigger value="all" className="flex items-center gap-1">
                      All ({stats.total})
                    </TabsTrigger>
                    {categories.slice(0, -1).map(category => {
                      const Icon = category.icon;
                      const count = getCategoryCount(category.id);
                      return (
                        <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-1">
                          <Icon className="h-4 w-4" />
                          <span className="hidden sm:inline">{category.label}</span>
                          <span className="sm:hidden">{category.id}</span>
                          ({count})
                        </TabsTrigger>
                      );
                    })}
                    <TabsTrigger value="favorites" className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      <span className="hidden sm:inline">Favorites</span>
                      <span className="sm:hidden">Fav</span>
                      ({stats.favorites})
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Security Overview - shown on all tabs */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-success">{Math.round(calculateSecurityScore())}%</p>
                        <p className="text-sm text-muted-foreground">Security Score</p>
                      </div>
                      <div className="h-2 w-16 bg-muted rounded-full">
                        <div 
                          className="h-2 bg-gradient-success rounded-full transition-all duration-300"
                          style={{ width: `${calculateSecurityScore()}%` }}
                        />
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-success">{stats.strong}</p>
                      <p className="text-sm text-muted-foreground">Strong Passwords</p>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-warning">{stats.needUpdate}</p>
                      <p className="text-sm text-muted-foreground">Need Updates</p>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-destructive">{stats.breached}</p>
                      <p className="text-sm text-muted-foreground">Breached</p>
                    </div>
                  </Card>
                </div>

                {/* Password List for all tabs */}
                <TabsContent value={activeTab} className="space-y-4">
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                      <span className="ml-2">Loading passwords...</span>
                    </div>
                  ) : filteredPasswords.length === 0 ? (
                    <div className="text-center py-12">
                      <Globe className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                        {searchTerm ? "No matching passwords found" : "No passwords yet"}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {searchTerm 
                          ? "Try adjusting your search terms" 
                          : "Start by adding your first password to keep it secure"
                        }
                      </p>
                      {!searchTerm && (
                        <PasswordDialog onSuccess={fetchPasswords}>
                          <Button className="bg-gradient-primary hover:opacity-90">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Your First Password
                          </Button>
                        </PasswordDialog>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredPasswords.map((password) => (
                        <PasswordEntry 
                          key={password.id} 
                          password={password} 
                          onUpdate={fetchPasswords}
                        />
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {!loading && stats.total > 0 && (
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2 text-primary">🛡️ Security Features Active</h3>
                <p className="text-sm text-muted-foreground">
                  Your passwords are encrypted and stored securely. Remember to use a strong master password 
                  and enable two-factor authentication for additional security.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default PasswordVault;