import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
            <ChefHat className="h-8 w-8 text-saffron" />
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              SpiceRoute
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-primary transition-smooth">
              Home
            </Link>
            <Link to="/recipes/snacks" className="text-foreground hover:text-primary transition-smooth">
              Snacks
            </Link>
            <Link to="/recipes/starters" className="text-foreground hover:text-primary transition-smooth">
              Starters
            </Link>
            <Link to="/recipes/main-course" className="text-foreground hover:text-primary transition-smooth">
              Main Course
            </Link>
            <Link to="/recipes/desserts" className="text-foreground hover:text-primary transition-smooth">
              Desserts
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;