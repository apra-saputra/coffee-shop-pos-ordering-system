'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

interface OrderItem {
  id: string;
  quantity: number;
  priceAtTime: number;
  product: {
    name: string;
  };
}

interface Order {
  id: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  items: OrderItem[];
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get order IDs from local storage (simulate session)
    const myOrderIds = JSON.parse(localStorage.getItem('myOrders') || '[]');

    if (myOrderIds.length === 0) {
      setLoading(false);
      return;
    }

    async function fetchMyOrders() {
      try {
        const fetchedOrders = await Promise.all(
          myOrderIds.map(async (id: string) => {
            const res = await fetch(`/api/orders/${id}`);
            if (res.ok) {
              return res.json();
            }
            return null;
          })
        );
        
        // Filter out nulls and sort by date descending
        const validOrders = fetchedOrders
          .filter(Boolean)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          
        setOrders(validOrders);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMyOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">No Orders Found</h1>
        <p className="text-muted-foreground mb-8">
          You haven't placed any orders yet.
        </p>
        <Link href="/" className="text-primary hover:underline">
          Browse Menu
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20';
      case 'COMPLETED':
        return 'bg-green-500/10 text-green-500 hover:bg-green-500/20';
      case 'CANCELLED':
        return 'bg-red-500/10 text-red-500 hover:bg-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      
      <div className="space-y-6">
        {orders.map((order) => (
          <Card key={order.id} className="overflow-hidden">
            <CardHeader className="bg-muted/50 pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-sm font-medium text-muted-foreground mb-1">
                    Order ID: {order.id.slice(-8).toUpperCase()}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString()} at{' '}
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <Badge variant="outline" className={getStatusColor(order.status)}>
                  {order.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex gap-4 items-center">
                      <span className="font-medium">{item.quantity}x</span>
                      <span>{item.product?.name || 'Unknown Product'}</span>
                    </div>
                    <span className="text-muted-foreground">
                      ${(item.priceAtTime * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t flex justify-between items-center">
                <span className="font-semibold text-lg">Total</span>
                <span className="font-bold text-xl">${order.totalAmount.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
