import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Tag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <CardHeader className="p-0">
        <Link href={`/store/products/${product.id}`} className="block relative w-full h-56 group">
          <Image
            src={product.imageUrl}
            alt={product.name}
            layout="fill"
            objectFit="cover"
            className="group-hover:opacity-90 transition-opacity"
            data-ai-hint={product.dataAiHint || 'product image'}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg mb-1 hover:text-primary">
          <Link href={`/store/products/${product.id}`}>{product.name}</Link>
        </CardTitle>
        <div className="flex items-center text-sm text-muted-foreground mb-2">
          <Tag size={14} className="mr-1 text-accent" />
          <span>{product.category}</span>
        </div>
        <CardDescription className="text-xs line-clamp-2 mb-2">{product.description}</CardDescription>
        <p className="text-lg font-semibold text-primary">₹{product.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Button asChild className="w-full">
          <Link href={`/store/products/${product.id}`} className="flex items-center gap-2">
             View Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
