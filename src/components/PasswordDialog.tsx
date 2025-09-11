import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Eye, EyeOff, RefreshCw, Copy } from "lucide-react";
import { calculatePasswordStrength, generateSecurePassword, encryptPassword } from "@/lib/password-utils";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const passwordSchema = z.object({
  title: z.string().min(1, "Title is required"),
  username: z.string().optional(),
  password: z.string().min(1, "Password is required"),
  url: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  notes: z.string().optional(),
  is_favorite: z.boolean().default(false),
});

type PasswordFormData = z.infer<typeof passwordSchema>;

interface PasswordDialogProps {
  children?: React.ReactNode;
  password?: any;
  onSuccess?: () => void;
}

const categories = [
  { value: "academic", label: "Academic" },
  { value: "social", label: "Social Media" },
  { value: "financial", label: "Banking & Finance" },
  { value: "work", label: "Work & Professional" },
  { value: "shopping", label: "Shopping & E-commerce" },
  { value: "entertainment", label: "Entertainment" },
  { value: "general", label: "General" },
];

export const PasswordDialog = ({ children, password, onSuccess }: PasswordDialogProps) => {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [strengthScore, setStrengthScore] = useState(0);
  const { toast } = useToast();

  const form = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      title: "",
      username: "",
      password: "",
      url: "",
      category: "general",
      notes: "",
      is_favorite: false,
    },
  });

  useEffect(() => {
    if (password) {
      form.reset({
        title: password.title,
        username: password.username || "",
        password: "", // Don't pre-fill password for security
        url: password.url || "",
        category: password.category,
        notes: password.notes || "",
        is_favorite: password.is_favorite,
      });
    }
  }, [password, form]);

  useEffect(() => {
    const currentPassword = form.watch("password");
    if (currentPassword) {
      const score = calculatePasswordStrength(currentPassword);
      setStrengthScore(score);
    }
  }, [form.watch("password")]);

  const generatePassword = () => {
    const newPassword = generateSecurePassword();
    form.setValue("password", newPassword);
    setStrengthScore(calculatePasswordStrength(newPassword));
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied to clipboard",
        description: "Password copied successfully",
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const onSubmit = async (data: PasswordFormData) => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: "Authentication required",
          description: "Please sign in to save passwords",
          variant: "destructive",
        });
        return;
      }

      const encryptedPassword = await encryptPassword(data.password);
      const strength = calculatePasswordStrength(data.password);

      const passwordData = {
        user_id: user.id,
        title: data.title,
        username: data.username || null,
        encrypted_password: encryptedPassword,
        url: data.url || null,
        category: data.category,
        notes: data.notes || null,
        is_favorite: data.is_favorite,
        strength_score: strength,
      };

      let result;
      if (password) {
        result = await supabase
          .from('passwords')
          .update({ ...passwordData, updated_at: new Date().toISOString() })
          .eq('id', password.id);
      } else {
        result = await supabase
          .from('passwords')
          .insert([passwordData]);
      }

      if (result.error) {
        throw result.error;
      }

      toast({
        title: password ? "Password updated" : "Password saved",
        description: password ? "Your password has been updated successfully" : "Your password has been saved securely",
      });

      setOpen(false);
      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error('Error saving password:', error);
      toast({
        title: "Error",
        description: "Failed to save password. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStrengthColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getStrengthText = (score: number) => {
    if (score >= 80) return "Strong";
    if (score >= 60) return "Medium";
    return "Weak";
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button className="bg-gradient-primary hover:opacity-90">
            <Plus className="h-4 w-4 mr-2" />
            Add Password
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{password ? "Edit Password" : "Add New Password"}</DialogTitle>
          <DialogDescription>
            {password ? "Update your password details" : "Securely store a new password in your vault"}
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Website/Service Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., University Portal" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username/Email</FormLabel>
                  <FormControl>
                    <Input placeholder="your.email@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password *</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter password"
                        {...field}
                        className="pr-20"
                      />
                      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={generatePassword}
                        >
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(field.value)}
                          disabled={!field.value}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </FormControl>
                  {field.value && (
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${
                            strengthScore >= 80 ? 'from-success to-success' :
                            strengthScore >= 60 ? 'from-warning to-warning' :
                            'from-destructive to-destructive'
                          }`}
                          style={{ width: `${strengthScore}%` }}
                        />
                      </div>
                      <span className={`text-sm font-medium ${getStrengthColor(strengthScore)}`}>
                        {getStrengthText(strengthScore)}
                      </span>
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Website URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Additional notes or security questions..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="is_favorite"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Mark as Favorite</FormLabel>
                    <FormDescription>
                      Add this password to your favorites for quick access
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : password ? "Update Password" : "Save Password"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};