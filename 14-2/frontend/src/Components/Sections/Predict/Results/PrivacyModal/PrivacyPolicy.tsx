'use client';

import { Shield } from 'lucide-react';
import { getPrivacyData } from '@/Constants/privacyData';
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

const PrivacyPolicy = () => {
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;
  const privacyData = getPrivacyData(language);
  
  return (
    <div className="bg-slate-800/50 rounded-lg p-6 space-y-4 max-h-96 overflow-y-auto">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
        <Shield className="w-5 h-5 text-blue-400" />
        <span>{predictText?.privacyPolicy?.title || "개인정보처리방침"}</span>
      </h3>
      
      <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
        <div className="mb-4">
          <p className="text-slate-300 mb-4">{privacyData.privacyIntroText}</p>
        </div>

        {privacyData.privacyPolicyContent.map((section, index) => (
          <div key={index}>
            <h4 className="font-semibold text-white mb-2">{section.title}</h4>
            {section.content && <p>{section.content}</p>}
            <ul className="list-disc list-inside ml-4 space-y-1">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="pt-4 border-t border-slate-600">
          <p className="text-blue-400 font-medium">
            {predictText?.privacyPolicy?.contact || "문의처:"} <a href={`mailto:${privacyData.contactEmail}`} className="hover:text-blue-300 transition-colors">{privacyData.contactEmail}</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy; 