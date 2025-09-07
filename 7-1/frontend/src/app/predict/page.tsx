import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";
import PredictHeader from "@/Components/Sections/predict/PredictHeader";

export default function PredictPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <PredictHeader />
        </div>
      </main>

      <Footer />
    </div>
  );
}
