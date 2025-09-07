"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/Components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { Alert, AlertDescription } from "@/Components/ui/alert";
import { Loader2, Ship, User } from "lucide-react";
import { PassengerData } from "@/Types/Predict";
import PassengerInfoForm from "./PassengerInfoForm";
import PassengerInfoSummary from "./PassengerInfoSummary";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PredictionFormProps {
  formData: PassengerData;
  setFormData: React.Dispatch<React.SetStateAction<PassengerData>>;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  error: string | null;
}

const PredictionForm = ({
  formData,
  setFormData,
  handleSubmit,
  isLoading,
  error,
}: PredictionFormProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  const handleInputChange = (
    field: keyof PassengerData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700">
        <CardHeader>
          <CardTitle className="text-2xl text-white flex items-center space-x-2">
            <User className="w-6 h-6" />
            <span>{predictText?.form?.title || "승객 정보 입력"}</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            {predictText?.form?.description || "타이타닉 승객의 정보를 입력해주세요"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <PassengerInfoForm
              formData={formData}
              onInputChange={handleInputChange}
            />

            {formData.sex && formData.embarked && (
              <PassengerInfoSummary formData={formData} />
            )}

            <Button
              type="submit"
              className="w-full h-12 text-lg bg-orange-600 hover:bg-orange-700 text-white"
              disabled={
                isLoading ||
                !formData.sex ||
                !formData.embarked ||
                !formData.pclass
              }
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  {predictText?.form?.predicting || "예측 중..."}
                </span>
              ) : (
                <>
                  <Ship className="w-5 h-5 mr-2" />
                  {predictText?.form?.submitButton || "예측하기"}
                </>
              )}
            </Button>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PredictionForm;
