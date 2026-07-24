"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, ShoppingBag, Package, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { stats } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Users,
  ShoppingBag,
  Package,
  Star,
};

const colorMap: Record<string, string> = {
  purple: "text-purple-400 bg-purple-500/20 border-purple-500/20",
  emerald: "text-emerald-400 bg-emerald-500/20 border-emerald-500/20",
  gold: "text-amber-400 bg-amber-500/20 border-amber-500/20",
  blue: "text-sky-400 bg-sky-500/20 border-sky-500/20",
};

function AnimatedCounter({
  target,
  suffix,
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(easeOut * target);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    const frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  const formatted =
    decimals > 0
      ? count.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.floor(count).toLocaleString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function FooterStats() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="mt-8 border-t border-white/10 pt-6"
    >
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = iconMap[stat.icon] || Users;
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <Card className="glass-card border-0">
                <CardContent className="flex items-center gap-3 p-4">
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                      colorMap[stat.color]
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-xl font-bold text-white">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {stat.label}
                      {stat.caption ? ` · ${stat.caption}` : ""}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="flex flex-col items-center justify-between gap-3 py-4 text-xs text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-heading font-bold text-white">PREMSHOP</span>
          <span>© 2026</span>
          <span>สงวนลิขสิทธิ์</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="cursor-pointer transition-colors hover:text-white">นโยบายความเป็นส่วนตัว</span>
          <span className="cursor-pointer transition-colors hover:text-white">เงื่อนไขการใช้งาน</span>
          <span className="cursor-pointer transition-colors hover:text-white">ติดต่อเรา</span>
        </div>
      </div>
    </motion.footer>
  );
}
