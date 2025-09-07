'use client';

import { Button } from '@/Components/ui/button';
import { Check } from 'lucide-react';
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PrivacyActionsProps {
  isAgreed: boolean;
  onClose: () => void;
  onSubmit: () => void;
  onCancel: () => void;
}

const PrivacyActions = ({ isAgreed, onClose, onSubmit, onCancel }: PrivacyActionsProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  return (
    <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
      <Button
        type="button"
        onClick={onCancel}
        className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white border-0 transition-colors"
      >
        {predictText?.privacyModal?.actions?.cancel || "취소"}
      </Button>
      <Button
        type="button"
        onClick={onSubmit}
        disabled={!isAgreed}
        className={`w-full sm:w-auto ${
          isAgreed
            ? 'bg-blue-600 hover:bg-blue-700 text-white'
            : 'bg-slate-600 text-slate-400 cursor-not-allowed'
        }`}
      >
        {isAgreed ? (
          <>
            <Check className="w-4 h-4 mr-2" />
            {predictText?.privacyModal?.actions?.agree || "공유하기"}
          </>
        ) : (
          predictText?.privacyModal?.agreementRequired || "동의 필요"
        )}
      </Button>
    </div>
  );
};

export default PrivacyActions; 