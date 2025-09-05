import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-image.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Traditional Indian dishes spread on a wooden table" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30" />
      </div>
      
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Discover Authentic
          <span className="block bg-gradient-hero bg-clip-text text-transparent">
            Indian Recipes
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
          Explore the rich flavors and aromatic spices of traditional Indian cuisine. 
          From street food snacks to royal biryanis.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="bg-saffron hover:bg-saffron-light text-white px-8 py-3 text-lg font-semibold shadow-warm transition-bounce">
            <Link to="#categories">Explore Recipes</Link>
          </Button>
          
          <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold transition-smooth">
            <Link to="/recipes/main-course">Popular Dishes</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;