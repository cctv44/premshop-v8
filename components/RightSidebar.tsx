"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  Plus,
  Clock,
  CheckCircle2,
  MessageCircle,
  MessageSquare,
  Send,
  ChevronRight,
  Gem,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { currentUser, recentPurchases, socialLinks } from "@/lib/data";

const socialIconMap: Record<string, React.ElementType> = {
  MessageCircle,
  MessageSquare,
  Send,
};

const brandColor: Record<string, string> = {
  Netflix: "#E50914",
  "Netflix Premium": "#E50914",
  "Spotify Premium": "#1DB954",
  "Disney+": "#1F80E0",
  "YouTube Premium": "#FF0000",
};

export function RightSidebar() {
  return (
    <motion.aside
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="sticky top-16 hidden h-[calc(100vh-4rem)] w-80 flex-col border-l border-white/10 bg-[#0c0c14]/80 backdrop-blur-xl xl:flex lg:top-[72px] lg:h-[calc(100vh-72px)]"
    >
      <ScrollArea className="scrollbar-thin flex-1 px-4 py-4">
        {/* Wallet */}
        <Card className="relative mb-4 overflow-hidden border-0 bg-gradient-to-br from-purple-600/25 to-emerald-600/10 p-0">
          <CardContent className="relative p-4">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-300">
                <Wallet className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-white">กระเป๋าเงินของคุณ</span>
            </div>
            <p className="mb-1 text-xs text-muted-foreground">ยอดเงินคงเหลือ</p>
            <div className="mb-4 flex items-center gap-2">
              <Gem className="h-6 w-6 shrink-0 text-gold" />
              <span className="font-heading text-3xl font-black text-gradient-gold">
                ฿{currentUser.balance.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <Button className="h-11 w-full gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 font-semibold text-white shadow-lg shadow-purple-500/25 hover:from-purple-600 hover:to-purple-700">
              <Plus className="h-4 w-4" />
              เติมเงิน
            </Button>
          </CardContent>
        </Card>

        {/* Recent purchases */}
        <Card className="mb-4 border-0 bg-card/70 p-0">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-semibold text-white">
                <Clock className="h-4 w-4 text-purple-400" />
                การซื้อล่าสุด
              </span>
              <Button
                variant="ghost"
                className="h-7 gap-0.5 rounded-lg px-2 text-[11px] text-purple-300 hover:bg-white/5 hover:text-purple-200"
              >
                ดูทั้งหมด
                <ChevronRight className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-2.5">
              {recentPurchases.map((purchase, index) => (
                <motion.div
                  key={purchase.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="flex items-center gap-3 rounded-xl bg-white/5 p-2.5 transition-colors hover:bg-white/10"
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-black text-white"
                    style={{ backgroundColor: brandColor[purchase.productName] || "#8b5cf6" }}
                  >
                    {purchase.productName[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">{purchase.productName}</p>
                    <p className="text-[10px] text-muted-foreground">{purchase.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-400">฿{purchase.price}</p>
                    <Badge className="border-0 bg-emerald-500/20 px-1 text-[9px] text-emerald-400">
                      <CheckCircle2 className="mr-0.5 h-2.5 w-2.5" />
                      สำเร็จ
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Promotion */}
        <Card className="relative mb-4 overflow-hidden border-0 bg-gradient-to-br from-gold/20 to-purple-500/15 p-0">
          <CardContent className="relative p-4">
            <div className="mb-1 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              <p className="text-sm font-bold text-white">โปรโมชั่นสุดคุ้ม!</p>
            </div>
            <p className="mb-1 text-xs text-muted-foreground">เติมเงินครั้งแรก</p>
            <p className="mb-3 text-sm text-white">
              รับโบนัสเพิ่ม <span className="text-xl font-black text-gradient-gold">10%</span>
            </p>
            <Button className="h-9 w-full rounded-xl bg-gradient-to-r from-gold to-amber-500 text-xs font-bold text-black shadow-lg shadow-amber-500/25 hover:from-amber-400 hover:to-amber-500">
              ดูโปรโมชั่น
            </Button>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="border-0 bg-card/70 p-0">
          <CardContent className="p-4">
            <p className="mb-3 text-sm font-semibold text-white">ช่องทางติดต่อ</p>
            <div className="grid grid-cols-3 gap-2">
              {socialLinks.map((link) => {
                const Icon = socialIconMap[link.icon] || MessageCircle;
                return (
                  <Button
                    key={link.id}
                    variant="ghost"
                    className="flex h-auto flex-col items-center gap-1.5 rounded-xl bg-white/5 py-3 text-white hover:bg-white/10"
                  >
                    <Icon className="h-5 w-5" style={{ color: link.color }} />
                    <span className="text-[11px] font-medium text-white">{link.name}</span>
                    <span className="text-[9px] text-muted-foreground">{link.label}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </ScrollArea>
    </motion.aside>
  );
}
