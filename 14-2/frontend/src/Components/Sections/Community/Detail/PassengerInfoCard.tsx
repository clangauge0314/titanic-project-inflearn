"use client";

import { motion } from "framer-motion";
import { User, DollarSign, Users, Heart, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { PredictionData } from "@/Types/Community";
import {
  getClassIcon,
  getClassName,
  getEmbarkedName,
} from "@/Utils/communityDetailUtils";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface PassengerInfoCardProps {
  prediction: PredictionData | null;
}

export default function PassengerInfoCard({
  prediction,
}: PassengerInfoCardProps) {
  if (!prediction) {
    return null;
  }

  const { language } = useLanguageStore();
  const communityText = languageTexts[language]?.community;

  const totalFamilyMembers =
    prediction.input_data.siblings_spouses +
    prediction.input_data.parents_children;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <Card className="bg-slate-800/30 backdrop-blur-sm border-slate-700">
        <CardHeader>
          <CardTitle className="text-2xl text-white flex items-center space-x-2">
            <User className="w-6 h-6" />
            <span>{communityText?.detail?.passengerInfo || "승객 정보"}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg">
              <div
                className={`w-3 h-3 rounded-full ${
                  prediction.input_data.sex === "male"
                    ? "bg-blue-400"
                    : "bg-pink-400"
                }`}
              />
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.gender || "성별"}</p>
                <p className="text-white font-medium">
                  {prediction.input_data.sex === "male" ? communityText?.predictionCard?.male || "남성" : communityText?.predictionCard?.female || "여성"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg">
              <div className="w-3 h-3 bg-orange-400 rounded-full" />
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.age || "나이"}</p>
                <p className="text-white font-medium">
                  {prediction.input_data.age}{communityText?.predictionCard?.age || "세"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg">
              {getClassIcon(prediction.input_data.passenger_class)}
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.cabinClass || "객실 등급"}</p>
                <p className="text-white font-medium">
                  {getClassName(prediction.input_data.passenger_class)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.fare || "요금"}</p>
                <p className="text-white font-medium">
                  £{prediction.input_data.fare}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg">
              <Users className="w-6 h-6 text-purple-400" />
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.siblingsSpouse || "형제자매/배우자"}</p>
                <p className="text-white font-medium">
                  {prediction.input_data.siblings_spouses}{communityText?.predictionCard?.people || "명"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg">
              <Heart className="w-6 h-6 text-red-400" />
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.parentsChildren || "부모/자녀"}</p>
                <p className="text-white font-medium">
                  {prediction.input_data.parents_children}{communityText?.predictionCard?.people || "명"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg sm:col-span-2">
              <MapPin className="w-6 h-6 text-sky-400" />
              <div>
                <p className="text-slate-400 text-sm">{communityText?.detail?.embarkedPort || "탑승 항구"}</p>
                <p className="text-white font-medium">
                  {getEmbarkedName(prediction.input_data.embarked_port)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-700/20 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="w-4 h-4 text-purple-400" />
              <span className="text-slate-400 text-sm">{communityText?.detail?.familyInfo || "가족 정보"}</span>
            </div>
            <p className="text-white">
              {communityText?.detail?.familyInfo || "가족 정보"}:{" "}
              <span className="font-bold text-purple-400">
                {totalFamilyMembers}{communityText?.predictionCard?.people || "명"}
              </span>
              {totalFamilyMembers === 0 && (
                <span className="text-slate-400 ml-2">{communityText?.detail?.alone || "혼자 탑승"}</span>
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
