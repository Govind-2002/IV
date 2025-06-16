'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Package, Truck, Home as HomeIcon } from 'lucide-react';

// Mock order data structure
interface MockOrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  imageUrl: string;
}

interface MockOrder {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Pending Payment';
  totalAmount: number;
  shippingAddress: {
    name: string;
    addressLine1: string;
    city: string;
    state: string;
    zip: string;
  };
  items: MockOrderItem[];
}

const generateMockOrder = (orderId: string): MockOrder => ({
  id: orderId,
  date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
  status: 'Processing',
  totalAmount: 4299.00,
  shippingAddress: {
    name: 'John Doe',
    addressLine1: '123 Main St, Apt 101',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400001',
  },
  items: [
    { id: 'p1', name: 'Handcrafted Wooden Elephant', quantity: 1, price: 450, imageUrl: 'https://placehold.co/100x100.png' },
    { id: 'p3', name: 'Silk Saree with Zari Border', quantity: 1, price: 3500, imageUrl: 'https://placehold.co/100x100.png' },
    { id: 'p4', name: 'Terracotta Diyas (Set of 4)', quantity: 1, price: 250, imageUrl: 'https://placehold.co/100x100.png' },
  ]
});


export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.orderId as string;
  const order = generateMockOrder(orderId); // Fetch or generate mock order details

  const getStatusIcon = (status: MockOrder['status']) => {
    switch (status) {
      case 'Processing': return <Package className="h-5 w-5 text-yellow-500" />;
      case 'Shipped': return <Truck className="h-5 w-5 text-blue-500" />;
      case 'Delivered': return <CheckCircle className="h-5 w-5 text-green-500" />;
      default: return <Package className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card className="max-w-2xl mx-auto shadow-xl">
        <CardHeader className="bg-primary/10 text-center p-6">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <CardTitle className="text-3xl font-bold text-primary">Thank You For Your Order!</CardTitle>
          <CardDescription className="text-lg">
            Your order <span className="font-semibold text-foreground">#{order.id}</span> has been placed successfully.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
            <div className="border rounded-md p-4 space-y-3">
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded" data-ai-hint="product mini image"/>
                    <span>{item.name} (x{item.quantity})</span>
                  </div>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <hr/>
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Order Details</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><strong>Order Date:</strong> {order.date}</li>
              <li className="flex items-center"><strong>Status:</strong> 
                <span className="ml-2 flex items-center gap-1 font-medium text-foreground">
                    {getStatusIcon(order.status)} {order.status}
                </span>
              </li>
              <li>
                <strong>Shipping To:</strong> {order.shippingAddress.name}, {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zip}
              </li>
            </ul>
          </div>
          
          <div className="bg-secondary/50 p-4 rounded-md text-sm">
            <p>You will receive an email confirmation shortly with your order details and tracking information (once shipped). If you have any questions, please <Link href="/contact" className="underline text-primary hover:text-primary/80">contact us</Link>.</p>
          </div>

        </CardContent>
        <CardFooter className="p-6 flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild variant="outline">
            <Link href="/store">Continue Shopping</Link>
          </Button>
          <Button asChild>
            <Link href="/">
              <HomeIcon className="mr-2 h-4 w-4"/> Back to Homepage
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
