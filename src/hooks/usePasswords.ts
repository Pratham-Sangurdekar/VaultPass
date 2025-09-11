import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Password {
  id: string;
  title: string;
  username: string | null;
  encrypted_password: string;
  url: string | null;
  category: string;
  notes: string | null;
  is_favorite: boolean;
  strength_score: number;
  created_at: string;
  updated_at: string;
  last_used_at: string;
}

export interface PasswordStats {
  total: number;
  strong: number;
  medium: number;
  weak: number;
  favorites: number;
  recentlyUsed: number;
  needUpdate: number;
  breached: number;
}

export const usePasswords = () => {
  const [passwords, setPasswords] = useState<Password[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchPasswords = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setPasswords([]);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('passwords')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (fetchError) {
        throw fetchError;
      }

      setPasswords(data || []);
    } catch (err) {
      console.error('Error fetching passwords:', err);
      setError('Failed to load passwords');
      toast({
        title: "Error",
        description: "Failed to load your passwords. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const getPasswordStats = useCallback((): PasswordStats => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sixMonthsAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);

    const stats: PasswordStats = {
      total: passwords.length,
      strong: passwords.filter(p => p.strength_score >= 80).length,
      medium: passwords.filter(p => p.strength_score >= 60 && p.strength_score < 80).length,
      weak: passwords.filter(p => p.strength_score < 60).length,
      favorites: passwords.filter(p => p.is_favorite).length,
      recentlyUsed: passwords.filter(p => new Date(p.last_used_at) > thirtyDaysAgo).length,
      needUpdate: passwords.filter(p => new Date(p.updated_at) < sixMonthsAgo).length,
      breached: 0, // This would be calculated based on breach checking
    };

    return stats;
  }, [passwords]);

  const getPasswordsByCategory = useCallback((category: string) => {
    if (category === 'all') return passwords;
    if (category === 'favorites') return passwords.filter(p => p.is_favorite);
    return passwords.filter(p => p.category === category);
  }, [passwords]);

  const searchPasswords = useCallback((query: string) => {
    if (!query.trim()) return passwords;
    
    const searchTerm = query.toLowerCase();
    return passwords.filter(password =>
      password.title.toLowerCase().includes(searchTerm) ||
      password.username?.toLowerCase().includes(searchTerm) ||
      password.url?.toLowerCase().includes(searchTerm) ||
      password.category.toLowerCase().includes(searchTerm) ||
      password.notes?.toLowerCase().includes(searchTerm)
    );
  }, [passwords]);

  const exportPasswords = useCallback(() => {
    try {
      const exportData = passwords.map(({ encrypted_password, ...rest }) => ({
        ...rest,
        // Remove encrypted password for security in export
        password: '[ENCRYPTED]'
      }));

      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `passwords-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
      
      toast({
        title: "Export successful",
        description: "Your passwords have been exported successfully",
      });
    } catch (error) {
      console.error('Export error:', error);
      toast({
        title: "Export failed",
        description: "Failed to export passwords",
        variant: "destructive",
      });
    }
  }, [passwords, toast]);

  // Set up real-time subscription
  useEffect(() => {
    fetchPasswords();

    const subscription = supabase
      .channel('passwords_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'passwords'
        },
        () => {
          fetchPasswords();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchPasswords]);

  return {
    passwords,
    loading,
    error,
    stats: getPasswordStats(),
    fetchPasswords,
    getPasswordsByCategory,
    searchPasswords,
    exportPasswords,
  };
};