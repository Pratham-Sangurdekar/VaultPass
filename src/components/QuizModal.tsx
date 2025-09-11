import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Trophy } from "lucide-react";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizModalProps {
  open: boolean;
  onClose: () => void;
  moduleId: string;
  onComplete: (score: number, points: number) => void;
}

const quizData: Record<string, QuizQuestion[]> = {
  'password-basics': [
    {
      id: '1',
      question: 'Which of these is the strongest password?',
      options: [
        'password123',
        'MyDog2024!',
        'Tr0ub4dor&3',
        'P@ssw0rd!'
      ],
      correctAnswer: 2,
      explanation: 'Tr0ub4dor&3 uses a mix of letters, numbers, and symbols with good length and unpredictability.'
    },
    {
      id: '2',
      question: 'How often should you reuse passwords across different accounts?',
      options: [
        'Always - it\'s easier to remember',
        'Sometimes - for less important accounts',
        'Never - each account should have a unique password',
        'Only for social media accounts'
      ],
      correctAnswer: 2,
      explanation: 'Each account should have a unique password to prevent credential stuffing attacks.'
    },
    {
      id: '3',
      question: 'What is the minimum recommended length for a strong password?',
      options: ['6 characters', '8 characters', '12 characters', '16 characters'],
      correctAnswer: 2,
      explanation: '12+ characters significantly increases security against brute force attacks.'
    }
  ],
  'two-factor': [
    {
      id: '1',
      question: 'Which 2FA method is most secure?',
      options: ['SMS codes', 'Email codes', 'Authenticator app', 'Security questions'],
      correctAnswer: 2,
      explanation: 'Authenticator apps are more secure than SMS as they can\'t be intercepted via SIM swapping.'
    },
    {
      id: '2',
      question: 'What should you do with backup codes for 2FA?',
      options: [
        'Store them in your email',
        'Write them down and store securely offline',
        'Save them in a text file on your computer',
        'Memorize them'
      ],
      correctAnswer: 1,
      explanation: 'Backup codes should be stored securely offline, separate from your devices.'
    }
  ],
  'phishing-detection': [
    {
      id: '1',
      question: 'Which is a common sign of a phishing email?',
      options: [
        'Professional company branding',
        'Urgent language and threats',
        'Proper grammar and spelling',
        'Relevant content to your account'
      ],
      correctAnswer: 1,
      explanation: 'Phishing emails often use urgent language to pressure victims into quick action.'
    },
    {
      id: '2',
      question: 'Before clicking a link in an email, you should:',
      options: [
        'Click it immediately if it looks legitimate',
        'Hover over it to see the actual URL',
        'Forward it to friends to verify',
        'Reply to ask if it\'s legitimate'
      ],
      correctAnswer: 1,
      explanation: 'Always hover over links to verify the destination URL before clicking.'
    }
  ]
};

const QuizModal = ({ open, onClose, moduleId, onComplete }: QuizModalProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions = quizData[moduleId] || [];
  const totalQuestions = questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;
    
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Quiz complete
      const correctAnswers = newAnswers.filter((answer, index) => 
        answer === questions[index].correctAnswer
      ).length;
      const score = Math.round((correctAnswers / totalQuestions) * 100);
      const points = score >= 80 ? 100 : score >= 60 ? 75 : 50;
      
      setQuizComplete(true);
      onComplete(score, points);
    }
  };

  const handleShowResult = () => {
    setShowResult(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers([]);
    setQuizComplete(false);
  };

  const handleClose = () => {
    resetQuiz();
    onClose();
  };

  if (questions.length === 0) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Quiz Not Available</DialogTitle>
          </DialogHeader>
          <p>This quiz is coming soon!</p>
          <Button onClick={handleClose}>Close</Button>
        </DialogContent>
      </Dialog>
    );
  }

  const currentQ = questions[currentQuestion];
  const correctAnswers = answers.filter((answer, index) => 
    answer === questions[index].correctAnswer
  ).length;
  const score = quizComplete ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Security Quiz</span>
            <Badge variant="outline">
              Question {currentQuestion + 1} of {totalQuestions}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        {!quizComplete ? (
          <div className="space-y-6">
            <Progress value={progress} className="w-full" />
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{currentQ.question}</h3>
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showResult}
                      className={`w-full p-4 text-left rounded-lg border transition-colors ${
                        selectedAnswer === index
                          ? showResult
                            ? index === currentQ.correctAnswer
                              ? 'border-success bg-success/10 text-success'
                              : 'border-destructive bg-destructive/10 text-destructive'
                            : 'border-primary bg-primary/10'
                          : showResult && index === currentQ.correctAnswer
                          ? 'border-success bg-success/10 text-success'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {showResult && (
                          <>
                            {index === currentQ.correctAnswer && (
                              <CheckCircle className="h-5 w-5 text-success" />
                            )}
                            {selectedAnswer === index && index !== currentQ.correctAnswer && (
                              <XCircle className="h-5 w-5 text-destructive" />
                            )}
                          </>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {showResult && (
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Explanation:</strong> {currentQ.explanation}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleClose}>
                Exit Quiz
              </Button>
              {!showResult ? (
                <Button 
                  onClick={handleShowResult}
                  disabled={selectedAnswer === null}
                >
                  Check Answer
                </Button>
              ) : (
                <Button onClick={handleNextQuestion}>
                  {currentQuestion < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="p-4 bg-primary/10 rounded-full">
                <Trophy className="h-12 w-12 text-primary" />
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-2">Quiz Complete!</h3>
              <p className="text-lg text-muted-foreground">
                You scored {correctAnswers} out of {totalQuestions} questions correct
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-primary">{score}%</p>
                  <p className="text-sm text-muted-foreground">Final Score</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-primary">
                    +{score >= 80 ? 100 : score >= 60 ? 75 : 50}
                  </p>
                  <p className="text-sm text-muted-foreground">Points Earned</p>
                </CardContent>
              </Card>
            </div>

            {score >= 80 && (
              <Badge className="bg-success text-success-foreground">
                Excellent Work! 🎉
              </Badge>
            )}

            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={resetQuiz}>
                Retake Quiz
              </Button>
              <Button onClick={handleClose}>
                Continue Learning
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuizModal;