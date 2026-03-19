"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/useCartStore";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  categoryId: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: product.imageUrl,
    });
    setQuantity(1); // Reset after adding
  };

  return (
    <Card className="flex flex-col overflow-hidden p-0 group">
      <div className="aspect-square bg-muted relative overflow-hidden">
        <picture>
          {product.imageUrl && <source srcSet={product.imageUrl} />}
          <Image
            src="/No_Image_Available.jpg"
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              // Jika gambar dari source gagal dimuat (404/broken), hapus source dan gunakan fallback
              e.currentTarget.parentElement
                ?.querySelectorAll("source")
                .forEach((s) => s.remove());
              e.currentTarget.src = "/No_Image_Available.jpg";
            }}
          />
        </picture>
      </div>
      <CardHeader className="p-4 flex items-center justify-between">
        <CardTitle className="line-clamp-1 text-xl">{product.name}</CardTitle>
        <div className="font-semibold text-lg text-primary">
          ${product.price.toFixed(2)}
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-1">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description || "No description available."}
        </p>
      </CardContent>
      <CardFooter className="p-4 md:h-12 h-16 gap-2 flex items-center">
        <div className="flex items-center border rounded-md">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-none"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
          >
            -
          </Button>
          <span className="w-8 text-center text-sm">{quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-none"
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </Button>
        </div>
        <Button onClick={handleAddToCart} className="flex-1">
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}
