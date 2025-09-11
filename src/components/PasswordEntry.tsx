import { useState } from "react";
import { 
  Globe, 
  Star, 
  Copy, 
  Eye, 
  EyeOff, 
  Edit, 
  Trash2, 
  ExternalLink,
  MoreVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PasswordDialog } from "./PasswordDialog";
import { decryptPassword, formatLastUsed } from "@/lib/password-utils";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface PasswordEntryProps {
  password: {
    id: string;
    title: string;
    username: string | null;
    encrypted_password: string;
    url: string | null;
    category: string;
    notes: string | null;
    is_favorite: boolean;
    strength_score: number;
    last_used_at: string;
    created_at: string;
    updated_at: string;
  };
  onUpdate: () => void;
}

export const PasswordEntry = ({ password, onUpdate }: PasswordEntryProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [decryptedPassword, setDecryptedPassword] = useState<string>("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const { toast } = useToast();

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

  const getCategoryIcon = (category: string) => {
    // Return appropriate icon based on category
    return Globe; // Default icon for now
  };

  const handleTogglePassword = async () => {
    if (!showPassword && !decryptedPassword) {
      setIsDecrypting(true);
      try {
        const decrypted = await decryptPassword(password.encrypted_password);
        setDecryptedPassword(decrypted);
        setShowPassword(true);
        
        // Update last_used_at
        await supabase
          .from('passwords')
          .update({ last_used_at: new Date().toISOString() })
          .eq('id', password.id);
          
        onUpdate();
      } catch (error) {
        console.error('Error decrypting password:', error);
        toast({
          title: "Error",
          description: "Failed to decrypt password",
          variant: "destructive",
        });
      } finally {
        setIsDecrypting(false);
      }
    } else {
      setShowPassword(!showPassword);
    }
  };

  const handleCopyPassword = async () => {
    if (!decryptedPassword) {
      await handleTogglePassword();
      return;
    }

    try {
      await navigator.clipboard.writeText(decryptedPassword);
      toast({
        title: "Copied to clipboard",
        description: "Password copied successfully",
      });
      
      // Update last_used_at
      await supabase
        .from('passwords')
        .update({ last_used_at: new Date().toISOString() })
        .eq('id', password.id);
        
      onUpdate();
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleCopyUsername = async () => {
    if (!password.username) return;
    
    try {
      await navigator.clipboard.writeText(password.username);
      toast({
        title: "Copied to clipboard",
        description: "Username copied successfully",
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleToggleFavorite = async () => {
    try {
      const { error } = await supabase
        .from('passwords')
        .update({ is_favorite: !password.is_favorite })
        .eq('id', password.id);

      if (error) throw error;

      toast({
        title: password.is_favorite ? "Removed from favorites" : "Added to favorites",
        description: password.is_favorite 
          ? "Password removed from favorites" 
          : "Password added to favorites",
      });
      
      onUpdate();
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast({
        title: "Error",
        description: "Failed to update favorite status",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async () => {
    try {
      const { error } = await supabase
        .from('passwords')
        .delete()
        .eq('id', password.id);

      if (error) throw error;

      toast({
        title: "Password deleted",
        description: "Password has been permanently deleted",
      });
      
      onUpdate();
    } catch (error) {
      console.error('Error deleting password:', error);
      toast({
        title: "Error",
        description: "Failed to delete password",
        variant: "destructive",
      });
    }
  };

  const handleOpenUrl = () => {
    if (password.url) {
      const url = password.url.startsWith('http') ? password.url : `https://${password.url}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const CategoryIcon = getCategoryIcon(password.category);

  return (
    <>
      <Card className="p-4 hover:shadow-card transition-all duration-200 group">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <CategoryIcon className="h-5 w-5 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-medium text-foreground truncate">{password.title}</h3>
                {password.is_favorite && (
                  <Star className="h-4 w-4 text-warning fill-current flex-shrink-0" />
                )}
              </div>
              
              {password.username && (
                <button
                  onClick={handleCopyUsername}
                  className="text-sm text-muted-foreground hover:text-primary truncate block text-left"
                  title="Click to copy username"
                >
                  {password.username}
                </button>
              )}
              
              {password.url && (
                <button
                  onClick={handleOpenUrl}
                  className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 mt-1"
                  title="Open website"
                >
                  <span className="truncate">{password.url}</span>
                  <ExternalLink className="h-3 w-3 flex-shrink-0" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2 flex-shrink-0">
            <div className="text-right">
              <Badge 
                variant="secondary" 
                className={`${getStrengthColor(password.strength_score)} capitalize mb-1`}
              >
                {getStrengthText(password.strength_score)}
              </Badge>
              <p className="text-xs text-muted-foreground">
                {formatLastUsed(password.last_used_at)}
              </p>
            </div>

            <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleTogglePassword}
                disabled={isDecrypting}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {isDecrypting ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                ) : showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyPassword}
                title="Copy password"
              >
                <Copy className="h-4 w-4" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <PasswordDialog password={password} onSuccess={onUpdate}>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                  </PasswordDialog>
                  
                  <DropdownMenuItem onClick={handleToggleFavorite}>
                    <Star className="h-4 w-4 mr-2" />
                    {password.is_favorite ? "Remove from favorites" : "Add to favorites"}
                  </DropdownMenuItem>
                  
                  {password.url && (
                    <DropdownMenuItem onClick={handleOpenUrl}>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Open website
                    </DropdownMenuItem>
                  )}
                  
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem 
                    onClick={() => setDeleteDialogOpen(true)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {showPassword && decryptedPassword && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="bg-muted rounded-md p-2 font-mono text-sm break-all">
              {decryptedPassword}
            </div>
          </div>
        )}

        {password.notes && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-sm text-muted-foreground">{password.notes}</p>
          </div>
        )}
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Password</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{password.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};