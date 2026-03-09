import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Shield, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-20 h-20 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-6 animate-fade-in">
          <Shield className="w-10 h-10 text-accent-foreground" />
        </div>
        <h1 className="font-display text-6xl font-bold text-foreground mb-2 animate-fade-in">404</h1>
        <p className="text-xl text-muted-foreground mb-6 animate-fade-in">
          This page doesn't exist
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 animate-fade-in"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </a>
      </div>
    </div>
  );
};

export default NotFound;
