import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";
import PredictHeader from "@/Components/Sections/predict/PredictHeader";
import PredictionForm from "@/Components/Sections/predict/Forms/PredictionForm";
import PredictionResult from "@/Components/Sections/predict/Forms/PredictionResult";

export default function PredictPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <PredictHeader />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PredictionForm />
            <PredictionResult />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
