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
import { Label } from "@/Components/ui/label";
import { User } from "lucide-react";

const PredictionForm = () => {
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
            <span>승객 정보 입력</span>
          </CardTitle>
          <CardDescription className="text-slate-400">
            타이타닉 승객의 정보를 입력해주세요
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={() => {}} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-white">탑승권 선택</Label>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-lg bg-orange-600 hover:bg-orange-700 text-white"
            >예측하기</Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PredictionForm;
