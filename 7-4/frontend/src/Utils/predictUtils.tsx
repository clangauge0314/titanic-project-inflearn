import React from "react";
import { PassengerData } from "@/Types/predict";
import { embarkedOptions } from "@/Constants/predictData";
import { Users, Crown, Anchor } from "lucide-react";

export const handleSubmit = async (
  e: React.FormEvent,
  formData: PassengerData
) => {
  e.preventDefault();

  console.log(formData);
};

export const getClassIcon = (pclass: number) => {
  switch (pclass) {
    case 1:
      return <Crown className="w-5 h-5 text-yellow-400" />;
    case 2:
      return <Users className="w-5 h-5 text-slate-400" />;
    case 3:
      return <Anchor className="w-5 h-5 text-orange-400" />;
    default:
      return null;
  }
};

export const getEmbarkedName = (embarked: string) => {
  const option = embarkedOptions.find(
    (o: { value: string }) => o.value === embarked
  );
  return option ? option.label.split(" - ")[1].replace(/[()]/g, "") : embarked;
};
