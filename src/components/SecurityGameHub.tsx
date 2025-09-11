import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import QuizModal from "./QuizModal";
import { 
  Trophy, 
  Target, 
  Brain, 
  Zap, 
  Award, 
  Star, 
  Lock, 
  Shield, 
  Eye, 
  Key,
  AlertTriangle,
  CheckCircle,
  Play
} from "lucide-react";

interface LearningModule {
  id: string;
  title: string;
  description: string;
  icon: any;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  points: number;
  completed: boolean;
  locked: boolean;
}

interface Achievement {
  id: number;
  name: string;
  description: string;
  earned: boolean;
  icon: any;
}

const SecurityGameHub = () => {
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [userStats, setUserStats] = useState({
    totalPoints: 475,
    streak: 7,
    completedModules: 2
  });
  const { toast } = useToast();
  
  const [modules, setModules] = useState<LearningModule[]>([
    {
      id: 'password-basics',
      title: 'Password Fundamentals',
      description: 'Learn the basics of creating strong, unique passwords',
      icon: Key,
      difficulty: 'Beginner',
      progress: 100,
      points: 250,
      completed: true,
      locked: false
    },
    {
      id: 'two-factor',
      title: '2FA Mastery',
      description: 'Master two-factor authentication and secure your accounts',
      icon: Shield,
      difficulty: 'Beginner',
      progress: 75,
      points: 180,
      completed: false,
      locked: false
    },
    {
      id: 'phishing-detection',
      title: 'Phishing Detective',
      description: 'Spot and avoid phishing attempts like a pro',
      icon: Eye,
      difficulty: 'Intermediate',
      progress: 30,
      points: 45,
      completed: false,
      locked: false
    },
    {
      id: 'secure-browsing',
      title: 'Safe Surfing',
      description: 'Navigate the web securely and protect your privacy',
      icon: Brain,
      difficulty: 'Intermediate',
      progress: 0,
      points: 0,
      completed: false,
      locked: true
    },
    {
      id: 'advanced-threats',
      title: 'Threat Hunter',
      description: 'Advanced techniques to identify and counter sophisticated attacks',
      icon: Target,
      difficulty: 'Advanced',
      progress: 0,
      points: 0,
      completed: false,
      locked: true
    }
  ]);

  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: 1, name: "First Steps", description: "Complete your first module", earned: true, icon: Star },
    { id: 2, name: "Password Pro", description: "Score 100% on password quiz", earned: true, icon: Key },
    { id: 3, name: "Shield Bearer", description: "Enable 2FA on 5 accounts", earned: false, icon: Shield },
    { id: 4, name: "Eagle Eye", description: "Identify 10 phishing attempts", earned: false, icon: Eye },
    { id: 5, name: "Security Scholar", description: "Complete 3 modules", earned: false, icon: Trophy }
  ]);

  const handleQuizComplete = (moduleId: string, score: number, points: number) => {
    setModules(prev => prev.map(module => {
      if (module.id === moduleId) {
        const newProgress = Math.max(module.progress, score);
        const completed = score >= 80;
        return {
          ...module,
          progress: newProgress,
          points: completed ? Math.max(module.points, points) : module.points,
          completed: completed || module.completed
        };
      }
      return module;
    }));

    setUserStats(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + points,
      completedModules: score >= 80 ? prev.completedModules + (modules.find(m => m.id === moduleId)?.completed ? 0 : 1) : prev.completedModules
    }));

    // Check for new achievements
    if (score >= 80) {
      toast({
        title: "Module Completed!",
        description: `You earned ${points} points with a ${score}% score!`,
      });
      
      // Unlock next module if applicable
      const moduleIndex = modules.findIndex(m => m.id === moduleId);
      if (moduleIndex < modules.length - 1) {
        setModules(prev => prev.map((module, index) => 
          index === moduleIndex + 1 ? { ...module, locked: false } : module
        ));
      }
    }
  };

  const handleStartChallenge = () => {
    toast({
      title: "Daily Challenge Started!",
      description: "Complete the phishing email quiz to earn bonus points!",
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-success text-success-foreground';
      case 'Intermediate': return 'bg-warning text-warning-foreground';
      case 'Advanced': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <>
      <section className="py-16 bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Security Learning Hub
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Level up your security knowledge through interactive challenges and earn rewards
            </p>
          </div>

          {/* Stats Dashboard */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-primary">{userStats.totalPoints}</p>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Target className="h-8 w-8 text-success mx-auto mb-2" />
                <p className="text-2xl font-bold text-success">{userStats.completedModules}/5</p>
                <p className="text-sm text-muted-foreground">Modules Complete</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Award className="h-8 w-8 text-warning mx-auto mb-2" />
                <p className="text-2xl font-bold text-warning">{achievements.filter(a => a.earned).length}/5</p>
                <p className="text-sm text-muted-foreground">Achievements</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Zap className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-primary">{userStats.streak}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </CardContent>
            </Card>
          </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Learning Modules */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold mb-6">Learning Modules</h3>
            <div className="space-y-4">
              {modules.map((module) => (
                <Card key={module.id} className={`transition-all hover:shadow-lg ${module.locked ? 'opacity-50' : ''}`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${module.completed ? 'bg-success/20' : 'bg-primary/20'}`}>
                          <module.icon className={`h-6 w-6 ${module.completed ? 'text-success' : 'text-primary'}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{module.title}</CardTitle>
                          <CardDescription>{module.description}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getDifficultyColor(module.difficulty)}>
                          {module.difficulty}
                        </Badge>
                        {module.completed && <CheckCircle className="h-5 w-5 text-success" />}
                        {module.locked && <Lock className="h-5 w-5 text-muted-foreground" />}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-muted-foreground">Progress</span>
                      <span className="text-sm font-medium">{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} className="mb-4" />
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">{module.points} points earned</span>
                      <Button 
                        variant={module.completed ? "secondary" : "default"}
                        size="sm"
                        disabled={module.locked}
                        onClick={() => setActiveQuiz(module.id)}
                        className="gap-2"
                      >
                        <Play className="h-4 w-4" />
                        {module.completed ? "Retake Quiz" : module.progress > 0 ? "Continue Quiz" : "Start Quiz"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Achievements</h3>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className={`${achievement.earned ? 'border-primary/50 bg-primary/5' : 'border-muted'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${achievement.earned ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <achievement.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{achievement.name}</h4>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      {achievement.earned && (
                        <Badge variant="default" className="bg-primary">
                          Earned
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Daily Challenge */}
            <Card className="mt-8 border-warning/50 bg-warning/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Daily Challenge
                </CardTitle>
                <CardDescription>Complete today's challenge for bonus points!</CardDescription>
              </CardHeader>
              <CardContent>
                <h4 className="font-medium mb-2">Phishing Email Quiz</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Identify 3 phishing indicators in suspicious emails
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-warning border-warning">
                    +50 Bonus Points
                  </Badge>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleStartChallenge}
                  >
                    Start Challenge
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          </div>
        </div>
      </section>

      <QuizModal 
        open={!!activeQuiz}
        onClose={() => setActiveQuiz(null)}
        moduleId={activeQuiz || ''}
        onComplete={(score, points) => {
          if (activeQuiz) {
            handleQuizComplete(activeQuiz, score, points);
          }
          setActiveQuiz(null);
        }}
      />
    </>
  );
};

export default SecurityGameHub;