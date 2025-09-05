import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Oops! This recipe seems to be missing from our cookbook</p>
        <Button asChild size="lg" className="bg-saffron hover:bg-saffron-light">
          <Link to="/">Return to Kitchen</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
