"use client";

import React, { useState } from "react";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { getEmbarkedOptions } from "@/Constants/predictData";
import { PassengerData } from "@/Types/predict";
import TicketSelectionModal from "../Modal/TicketSelectionModal";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PassengerInfoFormProps {
  formData: PassengerData;
  onInputChange: (field: keyof PassengerData, value: string | number) => void;
}

const PassengerInfoForm = ({
  formData,
  onInputChange,
}: PassengerInfoFormProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;
  const embarkedOptions = getEmbarkedOptions(language);

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="pclass" className="text-white text-lg">
          {predictText?.form?.ticketSelection || "탑승권 선택"}
        </Label>
        <TicketSelectionModal
          isTicketModalOpen={isOpen}
          setIsTicketModalOpen={setIsOpen}
          onTicketSelect={(pclass, fare) => {
            onInputChange("pclass", pclass);
            onInputChange("fare", fare);
            setIsOpen(false);
          }}
          selectedPclass={formData.pclass}
          selectedFare={formData.fare}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div className="space-y-2">
          <Label htmlFor="sex" className="text-white text-lg">
            {predictText?.form?.gender || "성별"}
          </Label>
          <select
            id="sex"
            value={formData.sex}
            onChange={(e) => onInputChange("sex", e.target.value)}
            className="flex h-14 w-full rounded-xl border border-slate-600 bg-slate-800/50 backdrop-blur-sm px-5 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200"
          >
            <option
              value=""
              disabled
              className="bg-slate-800 text-slate-400 text-base"
            >
              {predictText?.form?.genderPlaceholder || "성별을 선택하세요"}
            </option>
            <option value="male" className="bg-slate-800 text-white text-base">
              {predictText?.form?.male || "남성"}
            </option>
            <option
              value="female"
              className="bg-slate-800 text-white text-base"
            >
              {predictText?.form?.female || "여성"}
            </option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="age" className="text-white text-lg">
            {predictText?.form?.age || "나이"}
          </Label>
          <Input
            id="age"
            type="number"
            min="0"
            max="120"
            step="0.1"
            value={formData.age}
            onChange={(e) =>
              onInputChange("age", parseFloat(e.target.value) || 0)
            }
            className="text-white text-base h-14 px-5 py-3"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div className="space-y-2">
          <Label htmlFor="sibsp" className="text-white text-lg">
            {predictText?.form?.siblingsSpouse || "형제/배우자 수"}
          </Label>
          <Input
            id="sibsp"
            type="number"
            min="0"
            value={formData.sibsp}
            onChange={(e) =>
              onInputChange("sibsp", parseInt(e.target.value) || 0)
            }
            className="text-white text-base h-14 px-5 py-3"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="parch" className="text-white text-lg">
            {predictText?.form?.parentsChildren || "부모/자녀 수"}
          </Label>
          <Input
            id="parch"
            type="number"
            min="0"
            value={formData.parch}
            onChange={(e) =>
              onInputChange("parch", parseInt(e.target.value) || 0)
            }
            className="text-white text-base h-14 px-5 py-3"
          />
        </div>
      </div>

      <div className="space-y-2 mt-4">
        <Label htmlFor="embarked" className="text-white text-lg">
          {predictText?.form?.embarked || "승선항"}
        </Label>
        <select
          id="embarked"
          value={formData.embarked}
          onChange={(e) => onInputChange("embarked", e.target.value)}
          className="flex h-14 w-full rounded-xl border border-slate-600 bg-slate-800/50 backdrop-blur-sm px-5 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200"
        >
          <option
            value=""
            disabled
            className="bg-slate-800 text-slate-400 text-base"
          >
            {predictText?.form?.embarkedPlaceholder || "승선항을 선택하세요"}
          </option>
          {embarkedOptions.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-slate-800 text-white text-base"
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );
};

export default PassengerInfoForm;
