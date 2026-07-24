"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  ShieldCheck,
  Check,
  Zap,
  Copy,
  FileText,
  RefreshCw,
  Package,
  CheckCircle2,
  Crown,
  Mail,
  Lock,
  KeyRound,
  Calendar,
  Hash,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Product, FakeAccount } from "@/lib/types";
import { generateFakeAccount } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ProductModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

type Step = "details" | "loading" | "success";

export function ProductModal({ product, open, onClose }: ProductModalProps) {
  const [step, setStep] = useState<Step>("details");
  const [account, setAccount] = useState<FakeAccount | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep("details");
      setAccount(null);
      setCopied(false);
    }
  }, [open]);

  const buildReceipt = () => {
    if (!account || !product) return "";
    return `PREMSHOP - ใบเสร็จการสั่งซื้อ
สินค้า: ${product.name}
อีเมล: ${account.email}
ชื่อผู้ใช้: ${account.username}
รหัสผ่าน: ${account.password}
PIN: ${account.pin}
โปรไฟล์: ${account.profile}
หมายเลขคำสั่งซื้อ: ${account.orderId}
วันที่สั่งซื้อ: ${account.purchaseDate}`;
  };

  const handleBuy = () => {
    setStep("loading");
    setTimeout(() => {
      setAccount(generateFakeAccount());
      setStep("success");
    }, 1800);
  };

  const handleCopyAll = () => {
    const text = buildReceipt();
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const text = buildReceipt();
    if (!text || !product) return;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${product.id}-account.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-2xl overflow-hidden border-white/10 bg-[#0c0c14] p-0">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-50 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="ปิด"
          >
            <X className="h-4 w-4" />
          </button>

          <AnimatePresence mode="wait">
            {step === "details" && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid gap-0 md:grid-cols-2"
              >
                {/* Artwork */}
                <div className="relative min-h-[260px] overflow-hidden md:min-h-[440px]">
                  <Image
                    src={product.art || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c14] via-transparent to-transparent" />
                  <div className="absolute left-4 top-4">
                    <span
                      className="rounded-lg px-3 py-1.5 text-sm font-black uppercase text-white shadow-lg"
                      style={{ backgroundColor: product.color }}
                    >
                      {product.logo}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-heading text-2xl font-bold text-white drop-shadow-lg">
                      {product.name}
                    </h3>
                    <Badge className="mt-2 border-0 bg-black/50 text-white backdrop-blur-sm">
                      <Star className="mr-1 h-3 w-3 fill-gold text-gold" />
                      {product.rating.toFixed(1)} · ขายแล้ว {product.sold.toLocaleString()} ครั้ง
                    </Badge>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <DialogHeader className="mb-4">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Badge className="border border-purple-500/30 bg-purple-500/20 text-[10px] text-purple-300">
                        {product.category}
                      </Badge>
                      <Badge className="border border-emerald-500/30 bg-emerald-500/20 text-[10px] text-emerald-400">
                        <Zap className="mr-1 h-2.5 w-2.5" />
                        จัดส่งใน {product.deliveryTime}
                      </Badge>
                    </div>
                    <DialogTitle className="font-heading text-xl font-bold text-white">
                      {product.name}
                    </DialogTitle>
                  </DialogHeader>

                  <div className="mb-4 flex items-baseline gap-3">
                    <span className="text-3xl font-black text-gradient-purple">฿{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ฿{product.originalPrice}
                      </span>
                    )}
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>

                  <div className="mb-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/5 p-3">
                      <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <Package className="h-3.5 w-3.5 text-purple-400" />
                        คงเหลือ
                      </div>
                      <p className="text-sm font-semibold text-white">{product.stock} ชิ้น</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-3">
                      <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                        รับประกัน
                      </div>
                      <p className="text-sm font-semibold text-white">{product.warranty}</p>
                    </div>
                  </div>

                  <div className="mb-5">
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      คุณสมบัติ
                    </h4>
                    <ul className="space-y-1.5">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-white">
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    onClick={handleBuy}
                    className="h-12 w-full rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-base font-bold text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-[1.02] hover:from-purple-600 hover:to-purple-700"
                  >
                    <Crown className="mr-2 h-4 w-4" />
                    ซื้อเลย · ฿{product.price}
                  </Button>
                </div>
              </motion.div>
            )}

            {step === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex min-h-[400px] flex-col items-center justify-center p-12"
              >
                <div className="relative mb-6 h-24 w-24">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-4 border-purple-500/20 border-t-purple-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="h-8 w-8 text-purple-400" />
                  </div>
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold text-white">กำลังดำเนินการสั่งซื้อ</h3>
                <p className="text-sm text-muted-foreground">กรุณารอสักครู่ ระบบกำลังเตรียมบัญชีของคุณ...</p>
              </motion.div>
            )}

            {step === "success" && account && (
              <motion.div
                key="success"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6"
              >
                <div className="mb-6 flex flex-col items-center">
                  <div className="relative mb-4 h-20 w-20">
                    <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500/20" />
                    <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30">
                      <CheckCircle2 className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  <h3 className="mb-1 font-heading text-xl font-bold text-white">สั่งซื้อสำเร็จ!</h3>
                  <p className="text-sm text-muted-foreground">รายละเอียดบัญชีของคุณพร้อมใช้งานด้านล่าง</p>
                </div>

                <div className="mb-5 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-purple-500/10 p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-black text-white"
                      style={{ backgroundColor: product.color }}
                    >
                      {product.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{product.name}</h4>
                      <p className="text-sm text-emerald-400">฿{product.price}</p>
                    </div>
                  </div>

                  <Separator className="my-4 bg-white/10" />

                  <div className="grid gap-3">
                    <InfoRow icon={Mail} label="อีเมล" value={account.email} />
                    <InfoRow icon={User} label="ชื่อผู้ใช้" value={account.username} />
                    <InfoRow icon={Lock} label="รหัสผ่าน" value={account.password} masked />
                    <InfoRow icon={KeyRound} label="PIN" value={account.pin} />
                    <InfoRow icon={Crown} label="โปรไฟล์" value={account.profile} />
                    <InfoRow icon={Hash} label="หมายเลขคำสั่งซื้อ" value={account.orderId} />
                    <InfoRow icon={Calendar} label="วันที่สั่งซื้อ" value={account.purchaseDate} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    onClick={handleCopyAll}
                    className="h-11 rounded-xl border-white/10 bg-white/5 text-white hover:bg-white/10"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-400" />
                        คัดลอกแล้ว
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        คัดลอกทั้งหมด
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={handleDownload}
                    className="h-11 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 font-semibold text-white shadow-lg shadow-emerald-500/25 hover:from-emerald-600 hover:to-emerald-700"
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    ดาวน์โหลด TXT
                  </Button>
                </div>

                <Button
                  variant="ghost"
                  onClick={() => {
                    setStep("details");
                    setAccount(null);
                  }}
                  className="mt-3 h-10 w-full text-muted-foreground hover:text-white"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  ซื้ออีกครั้ง
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  masked,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  masked?: boolean;
}) {
  const [reveal, setReveal] = useState(false);
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-purple-400" />
        {label}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => masked && setReveal((r) => !r)}
          className="font-mono text-sm font-medium text-white"
        >
          {masked && !reveal ? "••••••••" : value}
        </button>
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6 rounded-md text-muted-foreground hover:bg-white/10 hover:text-white"
          onClick={() => navigator.clipboard.writeText(value)}
          aria-label={`คัดลอก${label}`}
        >
          <Copy className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}
