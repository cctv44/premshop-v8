import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { HeroBanner } from "@/components/HeroBanner";
import { ProductGrid } from "@/components/ProductGrid";
import { RightSidebar } from "@/components/RightSidebar";
import { FooterStats } from "@/components/FooterStats";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-dark">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0 px-4 py-6 lg:px-6">
          <HeroBanner />
          <ProductGrid />
          <FooterStats />
        </main>
        <RightSidebar />
      </div>
    </div>
  );
}
