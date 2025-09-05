import { recipes } from '@/data/recipes';
import RecipeCard from './RecipeCard';

const FeaturedRecipes = () => {
  // Show first 6 recipes as featured
  const featuredRecipes = recipes.slice(0, 6);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Recipes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Popular and authentic Indian dishes loved by food enthusiasts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRecipes;