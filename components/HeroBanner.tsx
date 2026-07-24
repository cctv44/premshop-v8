"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, BadgeCheck, Crown } from "lucide-react";
import { heroFeatures } from "@/lib/data";
import { cn } from "@/lib/utils";

const featureIconMap: Record<string, React.ElementType> = {
  Zap,
  ShieldCheck,
  BadgeCheck,
  Crown,
};

const featureColorMap: Record<string, string> = {
  emerald: "text-emerald-400 bg-emerald-500/15 border-emerald-500/20",
  purple: "text-purple-300 bg-purple-500/15 border-purple-500/20",
  gold: "text-amber-400 bg-amber-500/15 border-amber-500/20",
};

export function HeroBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mb-6"
    >
      {/* Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-purple-950/40">
        <Image
          src="/art/hero-banner.png"
          alt="ยินดีต้อนรับสู่ PREMSHOP"
          width={1024}
          height={512}
          priority
          className="h-48 w-full object-cover sm:h-60 lg:h-72"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080d]/80 via-[#08080d]/20 to-[#08080d]/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-2 inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-500/30 px-4 py-1 text-xs font-semibold text-white backdrop-blur-sm"
          >
            ยินดีต้อนรับสู่
          </motion.div>
          <h2 className="font-heading text-4xl font-black tracking-tight text-transparent sm:text-5xl lg:text-6xl bg-gradient-to-b from-white to-purple-300 bg-clip-text drop-shadow-[0_2px_20px_rgba(139,92,246,0.5)]">
            PREMSHOP
          </h2>
          <p className="mt-2 max-w-md text-pretty text-xs font-medium text-white/90 sm:text-sm">
            ร้านค้าดิจิทัลคุณภาพ บริการทันใจ 24 ชม.
          </p>
        </div>
      </div>

      {/* Feature strip */}
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
        {heroFeatures.map((feature, index) => {
          const Icon = featureIconMap[feature.icon] || ShieldCheck;
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.08 }}
              className="glass-card flex items-center gap-3 rounded-2xl border-0 p-3"
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                  featureColorMap[feature.color]
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{feature.title}</p>
                <p className="truncate text-[11px] text-muted-foreground">{feature.subtitle}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
