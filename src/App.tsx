import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

import Index from "./pages/Index";
import Auth from "./pages/Auth";   // ✅ Use this instead of Login/Signup
import Dashboard from "./pages/Dashboard";
import Generator from "./pages/Generator";
import Vault from "./pages/Vault";
import Security from "./pages/Security";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import Navigation from "./components/Navigation";

const queryClient = new QueryClient();

const App = () => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ThemeProvider>
          <AuthProvider value={{ session, setSession }}>
            <BrowserRouter>
            <div className="min-h-screen bg-background">
              {session && <Navigation />}
<Routes>
  {/* Force Auth page as entry point */}
  <Route path="/" element={<Navigate to="/auth" />} />

  {/* Auth page (always accessible) */}
  <Route path="/auth" element={<Auth />} />

  {/* Protected routes */}
  <Route
    path="/dashboard"
    element={session ? <Dashboard /> : <Navigate to="/auth" />}
  />
  <Route
    path="/generator"
    element={session ? <Generator /> : <Navigate to="/auth" />}
  />
  <Route
    path="/vault"
    element={session ? <Vault /> : <Navigate to="/auth" />}
  />
  <Route
    path="/security"
    element={session ? <Security /> : <Navigate to="/auth" />}
  />
  <Route
    path="/profile"
    element={session ? <Profile /> : <Navigate to="/auth" />}
  />

  {/* Catch all */}
  <Route path="*" element={<NotFound />} />
</Routes>
            </div>
            </BrowserRouter>
          </AuthProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
