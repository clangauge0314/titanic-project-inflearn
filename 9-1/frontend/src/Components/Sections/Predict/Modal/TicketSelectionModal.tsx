"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";
import { X, Ship, Ticket } from "lucide-react";

interface TicketSelectionModalProps {
  isTicketModalOpen: boolean;
  setIsTicketModalOpen: (open: boolean) => void;
  onTicketSelect?: (pclass: number, fare: number) => void;
}

const TicketSelectionModal = ({
  isTicketModalOpen,
  setIsTicketModalOpen,
  onTicketSelect,
}: TicketSelectionModalProps) => {
  return (
    <Dialog open={isTicketModalOpen} onOpenChange={setIsTicketModalOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="w-full h-32 border-slate-600 bg-slate-800/50 text-white hover:bg-slate-700"
        >
          <div className="flex items-center space-x-2">
            <Ticket className="w-5 h-5" />
            <span>탑승권을 선택하세요</span>
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-7xl w-[95vw] max-h-[90vh] overflow-y-auto bg-slate-900 border-slate-700">
        <button
          onClick={() => setIsTicketModalOpen(false)}
          className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground bg-slate-800 hover:bg-slate-700 p-2"
        >
          <X className="h-4 w-4 text-white" />
          <span className="sr-only">닫기</span>
        </button>

        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl text-white flex items-center space-x-2">
            <Ship className="w-6 h-6" />
            <span>타이타닉호 탑승권 선택</span>
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            1912년 4월 10일 출항 | 사우샘프턴 → 뉴욕
            <br />
            <span className="text-yellow-400 text-sm">
              💰 파운드: 1912년 당시 가격 | 달러: 2025년 기준 가치
            </span>
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 mt-6">

        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TicketSelectionModal;
