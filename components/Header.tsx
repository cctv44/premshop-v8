"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bell, Gem, Search, Plus, ChevronDown, Circle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { currentUser } from "@/lib/data";

export function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 glass border-b border-white/10"
    >
      <div className="flex h-16 items-center gap-3 px-4 lg:h-[72px] lg:gap-4 lg:px-6">
        {/* Logo */}
        <div className="flex min-w-fit items-center gap-2.5">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 shadow-lg shadow-purple-500/30">
            <Gem className="h-5 w-5 text-white" />
            <div className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-[#08080d]" />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-heading text-xl font-extrabold leading-none tracking-tight">
              <span className="text-white">PREM</span>
              <span className="text-gradient-purple">SHOP</span>
            </h1>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-purple-300/80">
              Digital Product Store
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="mx-2 flex max-w-xl flex-1 lg:mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="ค้นหาสินค้า..."
              className="h-11 w-full rounded-xl border-white/10 bg-white/5 pl-10 pr-16 text-sm placeholder:text-muted-foreground focus-visible:ring-purple-500/50"
            />
            <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:flex">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Wallet + Top up */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="hidden items-center gap-2 rounded-xl border border-purple-500/20 bg-gradient-to-r from-purple-500/15 to-purple-600/5 py-1.5 pl-3 pr-1.5 md:flex"
        >
          <Gem className="h-4 w-4 text-purple-300" />
          <span className="text-sm font-bold text-white">
            ฿{currentUser.balance.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
          </span>
          <Button className="h-8 gap-1 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 px-3 text-xs font-semibold text-white shadow-md shadow-purple-500/25 hover:from-purple-600 hover:to-purple-700">
            <Plus className="h-3.5 w-3.5" />
            เติมเงิน
          </Button>
        </motion.div>

        {/* Notifications */}
        <Button
          size="icon"
          variant="ghost"
          className="relative h-11 w-11 rounded-xl bg-white/5 text-white hover:bg-white/10"
        >
          <Bell className="h-5 w-5" />
          {currentUser.notifications > 0 && (
            <Badge className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full border-2 border-[#08080d] bg-red-500 p-0 text-[10px] font-bold text-white">
              {currentUser.notifications}
            </Badge>
          )}
        </Button>

        {/* User */}
        <div className="flex items-center gap-2 border-l border-white/10 pl-2 sm:pl-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-xl border-2 border-purple-500/40 shadow-lg shadow-purple-500/20">
            <Image
              src={currentUser.avatar || "/placeholder.svg"}
              alt={currentUser.name}
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
          <div className="hidden lg:block">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-white">{currentUser.name}</span>
              <Badge className="h-4 rounded-md border-0 bg-gradient-to-r from-amber-400 to-amber-500 px-1.5 text-[9px] font-bold text-black">
                VIP {currentUser.vip}
              </Badge>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </div>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400">
              <Circle className="h-1.5 w-1.5 fill-current" />
              ออนไลน์
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
