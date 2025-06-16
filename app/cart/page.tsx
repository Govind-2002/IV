
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, totalAmount } = useCart();
  const { toast } = useToast();

  const handleRemoveItem = (productId: string) => {
    const itemToRemove = cartItems.find(item => item.id === productId);
    removeFromCart(productId);
    if (itemToRemove) {
        toast({
            title: `${itemToRemove.name} removed from cart.`,
            variant: "default"
        });
    }
  };
  
  const handleClearCart = () => {
    clearCart();
    toast({
        title: "Cart Cleared",
        description: "All items have been removed from your cart.",
        variant: "default"
    });
  }

  const shippingCost = totalAmount > 0 ? 50 : 0; // Example shipping
  const finalTotal = totalAmount + shippingCost;
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2"><ShoppingCart size={30}/> Your Shopping Cart</h1>
        {cartItems.length > 0 && (
          <Button variant="outline" onClick={handleClearCart}>
            <Trash2 size={16} className="mr-2"/> Clear Cart
          </Button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <Card className="text-center py-12 shadow-md">
          <CardContent>
            <ShoppingCart size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-xl text-muted-foreground mb-4">Your cart is empty.</p>
            <Button asChild>
              <Link href="/store">Continue Shopping</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            {cartItems.map(item => (
              <Card key={item.id} className="flex items-start gap-4 p-4 shadow-sm">
                <div className="relative w-24 h-24 rounded-md overflow-hidden shrink-0">
                  <Image src={item.imageUrl} alt={item.name} layout="fill" objectFit="cover" data-ai-hint={item.dataAiHint || 'product image'}/>
                </div>
                <div className="flex-grow">
                  <Link href={`/store/products/${item.id}`} className="hover:text-primary">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                  </Link>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                  <p className="text-md font-medium text-primary mt-1">₹{item.price.toFixed(2)}</p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="h-8 w-8">
                      <Minus size={14} />
                    </Button>
                    <Input 
                      type="number" 
                      value={item.quantity} 
                      readOnly 
                      className="h-8 w-12 text-center border-0 focus-visible:ring-0 px-0"
                    />
                    <Button variant="ghost" size="icon" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="h-8 w-8">
                      <Plus size={14} />
                    </Button>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)} className="text-destructive hover:text-destructive/80 h-8 w-8">
                    <X size={16} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="md:col-span-1">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>₹{shippingCost.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{finalTotal.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
