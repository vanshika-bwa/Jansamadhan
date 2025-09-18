import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-6xl font-bold bg-gradient-civic bg-clip-text text-transparent mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-foreground mb-2">Page Not Found</h2>
          <p className="text-muted-foreground">
            The civic issue you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-center space-x-2">
              <Search size={20} />
              <span>What were you looking for?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="space-y-2">
              <p>• Report a new civic issue</p>
              <p>• View your dashboard</p>
              <p>• Access worker portal</p>
              <p>• Check issue status</p>
            </CardDescription>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="bg-gradient-civic hover:opacity-90">
            <a href="/">
              <Home size={16} className="mr-2" />
              Return Home
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href="/dashboard">
              Go to Dashboard
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
