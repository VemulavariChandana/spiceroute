import { useParams, Link } from 'react-router-dom';
import { recipes } from '@/data/recipes';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Clock, Users, ChefHat } from 'lucide-react';

const RecipeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  
  if (!id) {
    return <div>Recipe not found</div>;
  }

  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-6 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Recipe not found</h1>
          <Button asChild>
            <Link to="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-cardamom/20 text-cardamom border-cardamom/30';
      case 'Medium': return 'bg-turmeric/20 text-cinnamon border-turmeric/30';
      case 'Hard': return 'bg-paprika/20 text-paprika border-paprika/30';
      default: return 'bg-muted text-muted-foreground border-muted';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link to={`/recipes/${recipe.category}`} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to {recipe.category.replace('-', ' ')}
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recipe Image */}
          <div className="space-y-4">
            <div className="relative h-80 lg:h-96 rounded-lg overflow-hidden">
              <img 
                src={recipe.image} 
                alt={recipe.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Recipe Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-3">
                {recipe.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">
                {recipe.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {recipe.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="flex flex-col items-center p-4">
                  <Clock className="h-6 w-6 text-saffron mb-2" />
                  <span className="text-sm text-muted-foreground">Cook Time</span>
                  <span className="font-semibold">{recipe.cookingTime} min</span>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex flex-col items-center p-4">
                  <Users className="h-6 w-6 text-saffron mb-2" />
                  <span className="text-sm text-muted-foreground">Servings</span>
                  <span className="font-semibold">{recipe.servings}</span>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex flex-col items-center p-4">
                  <ChefHat className="h-6 w-6 text-saffron mb-2" />
                  <span className="text-sm text-muted-foreground">Difficulty</span>
                  <Badge className={getDifficultyColor(recipe.difficulty)}>
                    {recipe.difficulty}
                  </Badge>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex flex-col items-center p-4">
                  <div className="h-6 w-6 rounded-full bg-saffron mb-2" />
                  <span className="text-sm text-muted-foreground">Category</span>
                  <span className="font-semibold capitalize">{recipe.category.replace('-', ' ')}</span>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Ingredients */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-saffron">Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-saffron mt-2 flex-shrink-0" />
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-saffron">Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-saffron text-white flex items-center justify-center font-semibold text-sm">
                      {index + 1}
                    </div>
                    <span className="pt-1">{instruction}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default RecipeDetailPage;