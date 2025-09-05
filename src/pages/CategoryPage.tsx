import { useParams } from 'react-router-dom';
import { recipes, recipeCategories } from '@/data/recipes';
import { RecipeCategory } from '@/types/recipe';
import RecipeCard from '@/components/RecipeCard';
import Header from '@/components/Header';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CategoryPage = () => {
  const { category } = useParams<{ category: RecipeCategory }>();
  
  if (!category) {
    return <div>Category not found</div>;
  }

  const categoryInfo = recipeCategories.find(cat => cat.id === category);
  const categoryRecipes = recipes.filter(recipe => recipe.category === category);

  if (!categoryInfo) {
    return <div>Category not found</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Category Hero */}
        <section className="relative h-64 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={categoryInfo.image} 
              alt={`${categoryInfo.name} category`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
          </div>
          
          <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-4 text-white hover:bg-white/10">
              <Link to="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {categoryInfo.name}
            </h1>
            <p className="text-xl text-white/90">
              {categoryInfo.description}
            </p>
          </div>
        </section>

        {/* Recipes Grid */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {categoryRecipes.length} Recipe{categoryRecipes.length !== 1 ? 's' : ''} Found
              </h2>
              <p className="text-muted-foreground">
                Authentic {categoryInfo.name.toLowerCase()} recipes from across India
              </p>
            </div>
            
            {categoryRecipes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No recipes found in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CategoryPage;