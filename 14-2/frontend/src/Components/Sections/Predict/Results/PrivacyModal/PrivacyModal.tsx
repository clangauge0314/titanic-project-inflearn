"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/Components/ui/dialog";
import { Shield, X } from "lucide-react";
import PrivacyPolicy from "./PrivacyPolicy";
import PrivacyAgreement from "./PrivacyAgreement";
import PrivacyActions from "./PrivacyActions";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

import { usePrediction } from "@/Hooks/usePrediction";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
  onDisagree?: () => void;
}

export default function PrivacyModal({
  isOpen,
  onClose,
  onAgree,
  onDisagree,
}: PrivacyModalProps) {
  const [isAgreed, setIsAgreed] = useState(false);
  const { deletePredictionResult } = usePrediction();
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  const handleSubmit = () => {
    if (isAgreed) {
      onAgree();
      onClose();
    }
  };

  const handleClose = () => {
    if (!isAgreed && onDisagree) {
      onDisagree();
      deletePredictionResult();
    }
    setIsAgreed(false);
    onClose();
  };

  const handleCancel = () => {
    deletePredictionResult();
    setIsAgreed(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] overflow-y-auto bg-slate-900 border-slate-700">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground bg-slate-800 hover:bg-slate-700 p-2"
        >
          <X className="h-4 w-4 text-white" />
          <span className="sr-only">{predictText?.privacyModal?.closeButton || "닫기"}</span>
        </button>

        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl text-white flex items-center space-x-2">
            <Shield className="w-6 h-6 text-blue-400" />
            <span>{predictText?.privacyModal?.title || "다른 사람에게 공유할까요?"}</span>
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            {predictText?.privacyModal?.description || "예측 결과를 공유하기 위해 개인정보 수집에 대한 동의가 필요합니다."}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 space-y-6">
            <PrivacyPolicy />
            <PrivacyAgreement
              isAgreed={isAgreed}
              onAgreementChange={setIsAgreed}
            />
            <PrivacyActions
              isAgreed={isAgreed}
              onClose={handleClose}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
        </div>
      </DialogContent>
    </Dialog>
  );
}
