import Header from "@/components/shared/Header";
import { MonthRecapBanner } from "@/features/habits/components/MonthRecapBanner";
export default function Home() {
  return (
    <div className="min-h-screen bg-[#FBF9F5]">
      <Header />
      <main className="px-6 py-6">
        <MonthRecapBanner />
      </main>
    </div>
  );
}
