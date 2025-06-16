
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { mockProducts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card'; 
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShoppingCart, Star, Tag, Minus, Plus } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { useCart } from '@/context/CartContext'; 

export default function ProductPage() {
  const params = useParams();
  const { toast } = useToast();
  const { addToCart } = useCart(); // Use cart context
  const productId = params.productId as string;
  const product = mockProducts.find(p => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">Loading product details...</div>;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-10">
          <h1 className="text-2xl font-semibold">Product not found</h1>
          <p className="text-muted-foreground mt-2">The product you are looking for does not exist or may have been removed.</p>
          <Button asChild variant="link" className="mt-4">
            <Link href="/store">Back to Store</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCartClick = () => {
    if (product) {
      addToCart(product, quantity);
      toast({
        title: `${product.name} added to cart!`,
        description: `Quantity: ${quantity}. Total: ₹${(product.price * quantity).toFixed(2)}`,
        action: (
          <Button asChild variant="outline" size="sm">
            <Link href="/cart">View Cart</Link>
          </Button>
        ),
      });
    }
  };
  
  const handleQuantityChange = (amount: number) => {
    setQuantity(prev => Math.max(1, prev + amount));
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card className="overflow-hidden shadow-xl">
        <div className="grid md:grid-cols-2 gap-0 md:gap-8"> 
          <div className="relative w-full aspect-square md:aspect-auto md:h-full min-h-[300px] md:min-h-[500px] bg-muted">
            <Image
              src={product.imageUrl}
              alt={product.name}
              layout="fill"
              objectFit="contain" 
              className="p-4 md:p-8" 
              priority
              data-ai-hint={product.dataAiHint || 'product detail image'}
            />
          </div>
          
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">{product.name}</h1> 
            <div className="flex items-center text-sm text-muted-foreground mb-4">
              <Tag size={16} className="mr-2 text-accent" />
              <span>{product.category}</span>
              <Separator orientation="vertical" className="h-4 mx-3" />
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} />
                ))}
                <span className="ml-1">(120 Reviews)</span>
              </div>
            </div>
            
            <p className="text-foreground/80 leading-relaxed mb-6">{product.description}</p>
            
            <p className="text-4xl font-bold text-primary mb-6">₹{product.price.toFixed(2)}</p>

            <div className="flex items-center gap-4 mb-6">
              <Label htmlFor="quantity" className="text-sm font-medium">Quantity:</Label>
              <div className="flex items-center border rounded-md">
                <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(-1)} className="h-10 w-10 rounded-r-none" disabled={quantity <= 1}>
                  <Minus size={16} />
                </Button>
                <Input 
                  id="quantity" 
                  type="number" 
                  value={quantity} 
                  readOnly 
                  className="h-10 w-16 text-center border-0 focus-visible:ring-0 bg-transparent"
                />
                <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(1)} className="h-10 w-10 rounded-l-none">
                  <Plus size={16} />
                </Button>
              </div>
            </div>
            
            <Button size="lg" onClick={handleAddToCartClick} className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2">
              <ShoppingCart size={20} /> Add to Cart
            </Button>

            <Separator className="my-8" />

            <div>
                <h4 className="font-semibold text-lg mb-2">Product Highlights</h4>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Authentic Indian Craftsmanship</li>
                    <li>High-Quality Materials</li>
                    <li>Ethically Sourced</li>
                    <li>Supports Local Artisans</li>
                </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
