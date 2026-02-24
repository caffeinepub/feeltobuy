import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section 
      className="relative flex min-h-[500px] items-center justify-center bg-cover bg-center bg-no-repeat md:min-h-[600px]"
      style={{ backgroundImage: 'url(/assets/generated/hero-background.dim_1920x600.png)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      
      <div className="container relative z-10 mx-auto px-4 py-20 text-center md:py-32">
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Discover Your Next
          <span className="block text-accent">Favorite Product</span>
        </h1>
        
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Shop the latest trends and timeless classics. Quality products, unbeatable prices, and exceptional service.
        </p>
        
        <Button 
          size="lg" 
          className="group gap-2 text-base"
          onClick={() => navigate({ to: '/products' })}
        >
          Shop Now
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
}
