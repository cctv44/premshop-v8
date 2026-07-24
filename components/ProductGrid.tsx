"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { products } from "@/lib/data";
import { Product } from "@/lib/types";

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 shadow-lg shadow-purple-500/25">
              <Flame className="h-4.5 w-4.5 text-white" />
            </div>
            <h2 className="font-heading text-xl font-bold text-white">สินค้าแนะนำ</h2>
          </div>
          <Button
            variant="ghost"
            className="h-9 gap-1 rounded-lg bg-white/5 px-3 text-xs font-medium text-purple-300 hover:bg-white/10 hover:text-purple-200"
          >
            ดูทั้งหมด
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      </motion.section>

      <ProductModal
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
