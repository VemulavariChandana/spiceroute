import { Link } from 'react-router-dom';
import { RecipeCategoryInfo } from '@/types/recipe';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: RecipeCategoryInfo;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <Link to={`/recipes/${category.id}`} className="group block">
      <Card className="overflow-hidden bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-2">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={category.image} 
            alt={`${category.name} category`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl font-bold text-white mb-1">
              {category.name}
            </h3>
            <p className="text-white/90 text-sm">
              {category.description}
            </p>
          </div>
        </div>
        
        <CardContent className="p-4">
          <div className="flex items-center justify-between text-primary group-hover:text-saffron transition-colors">
            <span className="font-medium">View Recipes</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CategoryCard;