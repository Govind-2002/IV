'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from '@/hooks/use-toast';
import { CreditCard, Landmark as BankIcon, ShoppingBag, User, Home, Mail, Phone } from 'lucide-react';
import { useRouter } from 'next/navigation';


export default function CheckoutPage() {
  const { toast } = useToast();
  const router = useRouter();
  // Mock order summary
  const orderSummary = {
    subtotal: 4249.00,
    shipping: 50.00,
    total: 4299.00,
    items: [
      { id: 'p1', name: 'Handcrafted Wooden Elephant', quantity: 1, price: 450 },
      { id: 'p3', name: 'Silk Saree with Zari Border', quantity: 1, price: 3500 },
      { id: 'p4', name: 'Terracotta Diyas (Set of 4)', quantity: 1, price: 250 },
    ]
  };

  const [paymentMethod, setPaymentMethod] = useState("card");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Simulate order placement
    toast({
      title: "Order Placed Successfully!",
      description: "Thank you for your purchase. Your order is being processed.",
      variant: "default",
    });
    // Redirect to a mock order confirmation page or homepage
    // For now, let's redirect to a conceptual order page
    const mockOrderId = `VC${Date.now()}`;
    router.push(`/orders/${mockOrderId}`);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Shipping & Billing Information */}
          <div className="md:col-span-2 space-y-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><User className="text-primary"/>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="you@example.com" required className="pl-10" />
                  </div>
                </div>
                 <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" required className="pl-10" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><Home className="text-primary"/>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Main St" required />
                </div>
                <div>
                  <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                  <Input id="apartment" placeholder="Apt #101" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="Mumbai" required />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input id="state" placeholder="Maharashtra" required />
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP Code</Label>
                    <Input id="zip" placeholder="400001" required />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><CreditCard className="text-primary"/>Payment Method</CardTitle>
                <CardDescription>All transactions are secure and encrypted.</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup defaultValue="card" value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  <Label htmlFor="payment-card" className="flex items-center p-4 border rounded-md cursor-pointer hover:border-primary has-[input:checked]:border-primary has-[input:checked]:bg-primary/10">
                    <RadioGroupItem value="card" id="payment-card" className="mr-3"/>
                    <CreditCard className="mr-2 h-5 w-5 text-primary"/> Credit/Debit Card
                  </Label>
                  {paymentMethod === "card" && (
                    <div className="ml-8 p-4 border-l border-primary/30 space-y-3">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input id="cardNumber" placeholder="•••• •••• •••• ••••" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label htmlFor="expiryDate">Expiry Date</Label>
                          <Input id="expiryDate" placeholder="MM/YY" />
                        </div>
                        <div>
                          <Label htmlFor="cvc">CVC</Label>
                          <Input id="cvc" placeholder="•••" />
                        </div>
                      </div>
                    </div>
                  )}
                  <Label htmlFor="payment-upi" className="flex items-center p-4 border rounded-md cursor-pointer hover:border-primary has-[input:checked]:border-primary has-[input:checked]:bg-primary/10">
                     <RadioGroupItem value="upi" id="payment-upi" className="mr-3"/>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-primary"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg> {/* Placeholder UPI icon */}
                    UPI (Paytm, Google Pay, etc.)
                  </Label>
                  {paymentMethod === "upi" && (
                     <div className="ml-8 p-4 border-l border-primary/30 space-y-3">
                        <Label htmlFor="upiId">Enter UPI ID</Label>
                        <Input id="upiId" placeholder="yourname@okhdfcbank" />
                        <p className="text-xs text-muted-foreground">You will receive a payment request on your UPI app.</p>
                    </div>
                  )}
                   <Label htmlFor="payment-netbanking" className="flex items-center p-4 border rounded-md cursor-pointer hover:border-primary has-[input:checked]:border-primary has-[input:checked]:bg-primary/10">
                     <RadioGroupItem value="netbanking" id="payment-netbanking" className="mr-3"/>
                     <BankIcon className="mr-2 h-5 w-5 text-primary"/> Net Banking
                  </Label>
                  {paymentMethod === "netbanking" && (
                     <div className="ml-8 p-4 border-l border-primary/30 space-y-3">
                        <Label htmlFor="bankSelect">Select Bank</Label>
                        <Input id="bankSelect" placeholder="Search for your bank" />
                        <p className="text-xs text-muted-foreground">You will be redirected to your bank's secure login page.</p>
                    </div>
                  )}
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="md:col-span-1">
            <Card className="shadow-md sticky top-24"> {/* Sticky for better UX on scroll */}
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><ShoppingBag className="text-primary"/>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>{orderSummary.items.length} items in cart</AccordionTrigger>
                    <AccordionContent className="space-y-3 max-h-60 overflow-y-auto pr-2">
                      {orderSummary.items.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                          <div>
                            <p className="font-medium">{item.name} (x{item.quantity})</p>
                            <p className="text-xs text-muted-foreground">₹{item.price.toFixed(2)} each</p>
                          </div>
                          <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₹{orderSummary.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>₹{orderSummary.shipping.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-xl">
                    <span>Total</span>
                    <span>₹{orderSummary.total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-3">
                 <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Place Order (₹{orderSummary.total.toFixed(2)})
                </Button>
                <p className="text-xs text-muted-foreground text-center">By placing your order, you agree to our <Link href="/terms" className="underline hover:text-primary">Terms of Service</Link>.</p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
