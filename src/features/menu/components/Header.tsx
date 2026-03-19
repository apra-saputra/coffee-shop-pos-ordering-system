"use client";

import Link from "next/link";
import { ShoppingCart, Coffee } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export function Header() {
  const items = useCartStore((state) => state.items);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="flex-1 h-16 w-full">
        <div className="container mx-auto px-4 py-8 flex items-center justify-between h-full">
          <Link href="/" className="flex items-center gap-2">
            <Coffee className="h-6 w-6" />
            <span className="font-bold text-lg">Coffee Shop</span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/orders"
              className="text-sm font-medium hover:underline"
            >
              My Orders
            </Link>
            <Link href="/cart" className="relative p-2">
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
