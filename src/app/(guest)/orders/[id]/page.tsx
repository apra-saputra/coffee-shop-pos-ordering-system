"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Receipt } from "lucide-react";
import { useRouter } from "next/navigation";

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

export default function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const { id } = React.use(params);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const response = await fetch(`/api/orders/${id}`);
        if (!response.ok) throw new Error("Order not found");
        const data = await response.json();
        setOrder(data);
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Order Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The order you're looking for doesn't exist or you don't have access to
          it.
        </p>
        <Button onClick={() => router.push("/")}>Go to Home</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Button
        variant="ghost"
        className="mb-8"
        onClick={() => router.push("/orders")}
      >
        <ChevronLeft className="mr-2 h-4 w-4" />
        Back to Orders
      </Button>

      <Card className="overflow-hidden border-2 border-muted shadow-l p-0">
        <CardHeader
          className={`flex flex-row items-center justify-between pb-8 pt-8 ${order.status.toLowerCase() === "completed" ? "bg-primary" : "bg-muted"}`}
        >
          <div className="flex items-center gap-4">
            <div className="bg-primary-foreground/20 p-3 rounded-full">
              <Receipt className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold tracking-tight">
                Order Details
              </CardTitle>
              <p className="text-primary-foreground/80 mt-1">
                ID: {order.id.toUpperCase()}
              </p>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="text-sm px-3 py-1 bg-background text-foreground shadow-sm"
          >
            {order.status}
          </Badge>
        </CardHeader>

        <CardContent className="py-8">
          <div className="space-y-6">
            <div className="flex justify-between text-sm text-muted-foreground pb-4 border-b">
              <span>Date</span>
              <span>{new Date(order.createdAt).toLocaleString()}</span>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-foreground/80">
                Items Ordered
              </h3>
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center py-2 group"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md text-sm group-hover:bg-primary/10 transition-colors">
                      {item.quantity}x
                    </span>
                    <span className="font-medium">
                      {item.product?.name || "Unknown Product"}
                    </span>
                  </div>
                  <span className="font-medium text-muted-foreground">
                    ${(item.priceAtTime * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t mt-8">
              <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                <span>Subtotal</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                <span>Tax (10%)</span>
                <span>${(order.totalAmount * 0.1).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <div className="py-3 w-full">
            <div className="flex justify-between items-center bg-muted py-4 rounded-lg w-full">
              <span className="font-bold text-lg">Total</span>
              <span className="font-bold text-2xl">
                ${(order.totalAmount * 1.1).toFixed(2)}
              </span>
            </div>
          </div>
        </CardFooter>
      </Card>

      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>Thank you for your order!</p>
        <p>If you have any questions, please contact our support.</p>
      </div>
    </div>
  );
}
