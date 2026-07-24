"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  index: number;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, index, onSelect }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group"
    >
      <Card className="glass-card flex h-full cursor-pointer flex-col overflow-hidden border-0 p-0 transition-all duration-300 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/20">
        {/* Artwork */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.art || "/placeholder.svg"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c14] via-transparent to-transparent" />

          {/* Brand logo */}
          <div className="absolute left-3 top-3">
            <span
              className="rounded-lg px-2.5 py-1 text-xs font-black uppercase tracking-tight text-white shadow-lg backdrop-blur-sm"
              style={{ backgroundColor: product.color }}
            >
              {product.logo}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute right-3 top-3">
            <Badge className="border-0 bg-black/50 text-[10px] font-semibold text-white backdrop-blur-sm">
              <Star className="mr-1 h-2.5 w-2.5 fill-gold text-gold" />
              {product.rating.toFixed(1)}
            </Badge>
          </div>

          {/* Instant */}
          <div className="absolute bottom-3 left-3">
            <Badge className="border border-emerald-500/30 bg-emerald-500/20 text-[10px] font-semibold text-emerald-400 backdrop-blur-sm">
              <Zap className="mr-1 h-2.5 w-2.5" />
              จัดส่งทันที
            </Badge>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col p-3.5">
          <p className="mb-0.5 text-[11px] text-muted-foreground">{product.category}</p>
          <h3 className="mb-2 line-clamp-1 text-sm font-bold text-white">{product.name}</h3>

          <div className="mb-2.5 flex items-baseline gap-2">
            <span className="text-xl font-black text-gradient-purple">฿{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ฿{product.originalPrice}
              </span>
            )}
          </div>

          <div className="mb-3 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1 text-gold">
              <Star className="h-3 w-3 fill-current" />
              <span className="font-semibold">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-muted-foreground">
              เหลือ <span className="font-semibold text-emerald-400">{product.stock}</span> ชิ้น
            </span>
          </div>

          <Button
            onClick={() => onSelect(product)}
            className="mt-auto h-9 w-full rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 text-xs font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:from-purple-600 hover:to-purple-700 hover:shadow-purple-500/40"
          >
            ดูรายละเอียด
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
