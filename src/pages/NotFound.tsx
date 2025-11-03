import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background pt-20">
      <div className="text-center px-4">
        <h1 className="mb-4">404</h1>
        <p className="mb-8 text-xl text-muted-foreground">Page not found</p>
        <Button variant="accent" size="lg" asChild className="gap-2">
          <a href="/">
            <ArrowLeft className="h-5 w-5" />
            Back to Home
          </a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
