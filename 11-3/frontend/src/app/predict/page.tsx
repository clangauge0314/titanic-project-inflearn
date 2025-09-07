"use client";

import { useState } from "react";

import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";
import PredictHeader from "@/Components/Sections/predict/PredictHeader";
import PredictionForm from "@/Components/Sections/predict/Forms/PredictionForm";
import PredictionResult from "@/Components/Sections/predict/Forms/PredictionResult";

import { PassengerData } from "@/Types/Predict";
import { handleSubmit } from "@/Utils/predictUtils";
import { usePrediction } from "@/Hooks/usePrediction";

export default function PredictPage() {
  const [formData, setFormData] = useState<PassengerData>({
    pclass: 0,
    sex: "",
    age: 30,
    sibsp: 0,
    parch: 0,
    fare: 0,
    embarked: "",
  });

  const [prediction, setPrediction] = useState<{
    prediction: string;
    survival_probability: number;
    survival_percentage: string;
  } | null>(null);

  const { predictSurvival, isLoading, error } = usePrediction();

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <PredictHeader />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PredictionForm
              formData={formData}
              setFormData={setFormData}
              handleSubmit={(e) => handleSubmit(e, formData, setPrediction, predictSurvival)}
              isLoading={isLoading}
              error={error}
            />
            <PredictionResult prediction={prediction} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
