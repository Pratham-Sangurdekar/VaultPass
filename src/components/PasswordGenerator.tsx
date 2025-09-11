import { useState, useEffect } from "react";
import { RefreshCw, Copy, Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const PasswordGenerator = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState([16]);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = "";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    const similar = "il1Lo0O";

    if (includeUppercase) charset += uppercase;
    if (includeLowercase) charset += lowercase;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    if (excludeSimilar) {
      charset = charset.split('').filter(char => !similar.includes(char)).join('');
    }

    let result = "";
    for (let i = 0; i < length[0]; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(result);
  };

  const getPasswordStrength = () => {
    const score = calculateStrength();
    if (score >= 80) return { label: "Very Strong", color: "success", description: "Excellent security" };
    if (score >= 60) return { label: "Strong", color: "primary", description: "Good security" };
    if (score >= 40) return { label: "Medium", color: "warning", description: "Adequate security" };
    return { label: "Weak", color: "destructive", description: "Poor security" };
  };

  const calculateStrength = () => {
    let score = 0;
    if (length[0] >= 12) score += 25;
    if (length[0] >= 16) score += 15;
    if (includeUppercase) score += 15;
    if (includeLowercase) score += 15;
    if (includeNumbers) score += 15;
    if (includeSymbols) score += 15;
    return score;
  };

  const copyPassword = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    generatePassword();
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeSimilar]);

  const strength = getPasswordStrength();

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-card">
      <CardHeader className="space-y-4">
        <div className="flex items-center space-x-2">
          <Zap className="h-6 w-6 text-primary" />
          <CardTitle>Password Generator</CardTitle>
        </div>
        <CardDescription>
          Create strong, unique passwords for all your accounts
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Generated Password */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Generated Password</label>
            <Badge variant={strength.color === 'success' ? 'default' : 'secondary'} 
                   className={strength.color === 'success' ? 'bg-gradient-success' : ''}>
              {strength.label}
            </Badge>
          </div>
          <div className="flex space-x-2">
            <Input 
              value={password} 
              readOnly 
              className="font-mono text-lg bg-muted/50"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={copyPassword}
              className="shrink-0"
            >
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={generatePassword}
              className="shrink-0"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{strength.description}</p>
        </div>

        {/* Password Length */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Length: {length[0]}</label>
          </div>
          <Slider
            value={length}
            onValueChange={setLength}
            max={128}
            min={4}
            step={1}
            className="w-full"
          />
        </div>

        {/* Character Options */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Include Characters</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="uppercase" 
                checked={includeUppercase}
                onCheckedChange={(checked) => setIncludeUppercase(checked === true)}
              />
              <label htmlFor="uppercase" className="text-sm">Uppercase (A-Z)</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="lowercase" 
                checked={includeLowercase}
                onCheckedChange={(checked) => setIncludeLowercase(checked === true)}
              />
              <label htmlFor="lowercase" className="text-sm">Lowercase (a-z)</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="numbers" 
                checked={includeNumbers}
                onCheckedChange={(checked) => setIncludeNumbers(checked === true)}
              />
              <label htmlFor="numbers" className="text-sm">Numbers (0-9)</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="symbols" 
                checked={includeSymbols}
                onCheckedChange={(checked) => setIncludeSymbols(checked === true)}
              />
              <label htmlFor="symbols" className="text-sm">Symbols (!@#$)</label>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 pt-2">
            <Checkbox 
              id="exclude-similar" 
              checked={excludeSimilar}
              onCheckedChange={(checked) => setExcludeSimilar(checked === true)}
            />
            <label htmlFor="exclude-similar" className="text-sm">Exclude similar characters (il1Lo0O)</label>
          </div>
        </div>

        {/* Security Tip */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <p className="text-sm text-primary font-medium mb-1">💡 Security Tip</p>
          <p className="text-sm text-muted-foreground">
            Use different passwords for each account. Passwords with 16+ characters, 
            mixed case, numbers, and symbols are most secure.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default PasswordGenerator;