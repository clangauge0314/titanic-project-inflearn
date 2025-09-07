"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PrivacyAgreementProps {
  isAgreed: boolean;
  onAgreementChange: (isAgreed: boolean) => void;
}

const PrivacyAgreement = ({
  isAgreed,
  onAgreementChange,
}: PrivacyAgreementProps) => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800/30 rounded-lg p-4 border border-slate-600"
      >
        <label className="flex items-start space-x-3 cursor-pointer">
          <div className="flex-shrink-0 mt-1">
            <input
              type="checkbox"
              checked={isAgreed}
              onChange={(e) => onAgreementChange(e.target.checked)}
              className="w-5 h-5 text-blue-600 bg-slate-700 border-slate-500 rounded focus:ring-blue-500 focus:ring-2"
            />
          </div>
          <div className="text-white">
            <div className="font-medium">
              {predictText?.privacyModal?.agreement?.title || "개인정보 수집 및 이용에 동의합니다."}
            </div>
            <div className="text-sm text-slate-400 mt-1">
              {predictText?.privacyModal?.agreement?.description || "위의 개인정보처리방침을 읽고 이해했으며, IP 주소 수집 및 이용에 동의합니다."}
            </div>
          </div>
        </label>
      </motion.div>

      {!isAgreed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 flex items-start space-x-3"
        >
          <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div className="text-yellow-400 text-sm">
            {predictText?.privacyModal?.warning || "개인정보처리방침에 동의해주셔야 예측 결과를 공유할 수 있습니다."}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default PrivacyAgreement;
