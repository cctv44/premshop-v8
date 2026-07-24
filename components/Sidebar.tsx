"use client";

import { motion } from "framer-motion";
import {
  Home,
  Newspaper,
  HelpCircle,
  ChevronRight,
  Flame,
  LayoutGrid,
  Sparkles,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 flex-col border-r border-white/10 bg-[#0c0c14]/80 backdrop-blur-xl lg:flex lg:top-[72px] lg:h-[calc(100vh-72px)]"
    >
      <ScrollArea className="scrollbar-thin flex-1 px-3 py-4">
        {/* Home */}
        <Button className="mb-4 h-12 w-full justify-start gap-3 rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-500/25 to-purple-600/10 text-sm font-semibold text-white hover:from-purple-500/35 hover:to-purple-600/20">
          <Home className="h-4 w-4 text-purple-300" />
          หน้าหลัก
          <Sparkles className="ml-auto h-4 w-4 text-purple-300" />
        </Button>

        {/* Categories */}
        <div className="mb-2 flex items-center justify-between px-2">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            หมวดหมู่สินค้า
          </h3>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        </div>

        <nav className="space-y-0.5">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.03 }}
            >
              <Button
                variant="ghost"
                className="h-11 w-full justify-between rounded-xl px-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-black text-white shadow-md"
                    style={{ backgroundColor: category.color }}
                  >
                    {category.logo}
                  </div>
                  <span className="font-medium">{category.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {category.hot && (
                    <Badge className="border-0 bg-red-500/20 px-1.5 text-[9px] text-red-400 hover:bg-red-500/30">
                      <Flame className="mr-0.5 h-2.5 w-2.5" />
                      HOT
                    </Badge>
                  )}
                  <span className="min-w-5 rounded-md bg-white/5 px-1.5 py-0.5 text-center text-xs text-muted-foreground">
                    {category.count}
                  </span>
                </div>
              </Button>
            </motion.div>
          ))}

          <Button
            variant="ghost"
            className="h-11 w-full justify-between rounded-xl px-2 text-sm text-purple-300 hover:bg-white/5 hover:text-purple-200"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5">
                <LayoutGrid className="h-3.5 w-3.5" />
              </div>
              <span className="font-medium">ดูหมวดหมู่ทั้งหมด</span>
            </div>
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </nav>

        <Separator className="my-4 bg-white/10" />

        <nav className="space-y-0.5">
          <Button
            variant="ghost"
            className="h-11 w-full justify-start gap-3 rounded-xl px-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-white"
          >
            <Newspaper className="h-4 w-4" />
            ข่าวสาร / ประกาศ
            <Badge className="ml-auto border-0 bg-emerald-500/20 px-1.5 text-[9px] font-bold text-emerald-400">
              NEW
            </Badge>
          </Button>
          <Button
            variant="ghost"
            className="h-11 w-full justify-start gap-3 rounded-xl px-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-white"
          >
            <HelpCircle className="h-4 w-4" />
            ช่วยเหลือ / FAQ
          </Button>
        </nav>

        {/* First top-up promo */}
        <div className="relative mt-4 overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-600/20 to-emerald-600/10 p-4">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold/20 text-gold">
              <Gift className="h-4 w-4" />
            </div>
            <p className="text-xs font-semibold text-white">เติมเงินครั้งแรก</p>
          </div>
          <p className="mb-1 text-sm text-white">
            รับโบนัสเพิ่ม <span className="text-2xl font-black text-gradient-gold">10%</span>
          </p>
          <p className="mb-3 text-[11px] leading-relaxed text-muted-foreground">
            สำหรับสมาชิกใหม่ที่เติมเงินครั้งแรกวันนี้
          </p>
          <Button className="h-9 w-full rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-xs font-semibold text-white shadow-lg shadow-purple-500/25 hover:from-purple-600 hover:to-purple-700">
            เติมเงินตอนนี้
          </Button>
        </div>
      </ScrollArea>
    </motion.aside>
  );
}
