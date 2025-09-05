import { Link } from 'react-router-dom';
import { Recipe } from '@/types/recipe';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, ChefHat } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-cardamom/20 text-cardamom border-cardamom/30';
      case 'Medium': return 'bg-turmeric/20 text-cinnamon border-turmeric/30';
      case 'Hard': return 'bg-paprika/20 text-paprika border-paprika/30';
      default: return 'bg-muted text-muted-foreground border-muted';
    }
  };

  return (
    <Link to={`/recipe/${recipe.id}`} className="group block">
      <Card className="overflow-hidden bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge className={getDifficultyColor(recipe.difficulty)}>
              {recipe.difficulty}
            </Badge>
          </div>
        </div>
        
        <CardHeader className="pb-2">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {recipe.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">
            {recipe.description}
          </p>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{recipe.cookingTime} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{recipe.servings} servings</span>
            </div>
            <div className="flex items-center gap-1">
              <ChefHat className="h-4 w-4" />
              <span className="capitalize">{recipe.category.replace('-', ' ')}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1">
            {recipe.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default RecipeCard;