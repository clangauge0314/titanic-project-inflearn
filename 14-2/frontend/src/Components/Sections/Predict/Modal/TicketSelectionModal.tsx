"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";
import {
  X,
  Ship,
  Ticket,
  Crown,
  Star,
  Users,
  Anchor,
  Camera,
  Check,
  RefreshCw,
} from "lucide-react";
import { fareOptionsData, galleryData, getFareOptionsData, getGalleryData } from "@/Constants/predictData";
import ImageGallery from "./ImageGallery/ImageGallery";
import { useCurrency } from "@/Hooks/useCurrency";
import { useLanguageStore } from "@/Store/languageStore";
import { languageTexts } from "@/Constants/languageTexts";

interface TicketSelectionModalProps {
  isTicketModalOpen: boolean;
  setIsTicketModalOpen: (open: boolean) => void;
  onTicketSelect?: (pclass: number, fare: number) => void;
  selectedPclass?: number;
  selectedFare?: number;
}

const TicketSelectionModal = ({
  isTicketModalOpen,
  setIsTicketModalOpen,
  onTicketSelect,
  selectedPclass,
  selectedFare,
}: TicketSelectionModalProps) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedGallery, setSelectedGallery] = useState<any[]>([]);
  const [galleryTitle, setGalleryTitle] = useState("");
  const [gallerySubtitle, setGallerySubtitle] = useState("");
  const { language } = useLanguageStore();
  const predictText = languageTexts[language]?.predict;
  const fareOptionsData = getFareOptionsData(language);
  const galleryData = getGalleryData(language);

  const { loading, fetchExchangeRates, convertToCurrency, formatCurrency } =
    useCurrency();

  useEffect(() => {
    if (isTicketModalOpen) {
      fetchExchangeRates();
    }
  }, [isTicketModalOpen, fetchExchangeRates]);

  const getSelectedTicketInfo = () => {
    if (!selectedPclass || !selectedFare) return null;

    const selectedTicket = fareOptionsData.find(
      (option) =>
        option.class === selectedPclass &&
        parseFloat(option.originalPrice.replace("£", "")) === selectedFare
    );

    return selectedTicket;
  };

  const selectedTicket = getSelectedTicketInfo();

  const getUsdPrice = (usdPriceString: string): number => {
    return parseFloat(usdPriceString.replace(/[$,]/g, ""));
  };

  const getClassIcon = (classNum: number, name: string) => {
    if (classNum === 1 && name.includes("스위트")) {
      return <Crown className="w-6 h-6 text-purple-300" />;
    }
    switch (classNum) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-300" />;
      case 2:
        return <Star className="w-5 h-5 text-blue-300" />;
      case 3:
        return <Users className="w-5 h-5 text-green-300" />;
      default:
        return <Anchor className="w-5 h-5 text-red-300" />;
    }
  };

  const getClassBgColor = (classNum: number, name: string) => {
    if (classNum === 1 && name.includes("스위트")) {
      return "bg-purple-900/20 border-purple-600/40";
    }
    switch (classNum) {
      case 1:
        return "bg-yellow-900/20 border-yellow-600/40";
      case 2:
        return "bg-blue-900/20 border-blue-600/40";
      case 3:
        return "bg-green-900/20 border-green-600/40";
      default:
        return "bg-red-900/20 border-red-600/40";
    }
  };

  const handleTicketSelect = (option: any) => {
    const fareValue = parseFloat(option.originalPrice.replace("£", ""));
    onTicketSelect?.(option.class, fareValue);
    setIsTicketModalOpen(false);
  };

  const handleGalleryOpen = (option: any) => {
    if (!galleryData || !galleryData[0]) {
      console.error("갤러리 데이터를 찾을 수 없습니다.");
      return;
    }

    const galleryDataForClass =
      galleryData[0][option.class as keyof (typeof galleryData)[0]];
    if (!galleryDataForClass) {
      console.error(
        `클래스 ${option.class}의 갤러리 데이터를 찾을 수 없습니다.`
      );
      return;
    }

    let galleryImages: any[] = [];
    let title = "";
    let subtitle = "";

    if (option.class === 1) {
      if (option.name.includes("스위트")) {
        galleryImages = (galleryDataForClass as any).suite || [];
        title = predictText?.ticketModal?.gallery?.suite?.title || "1등석 스위트 갤러리";
        subtitle = predictText?.ticketModal?.gallery?.suite?.subtitle || "최고급 스위트룸과 전용 시설들의 실제 모습";
      } else {
        galleryImages = (galleryDataForClass as any).stateroom || [];
        title = predictText?.ticketModal?.gallery?.stateroom?.title || "1등석 일반 갤러리";
        subtitle = predictText?.ticketModal?.gallery?.stateroom?.subtitle || "1등석 일반 객실과 시설들의 실제 모습";
      }
    } else {
      galleryImages = (galleryDataForClass as any).cabin || [];
      title = `${option.class}${predictText?.ticketModal?.gallery?.cabin?.title || "등석 갤러리"}`;
      subtitle = `${option.class}${predictText?.ticketModal?.gallery?.cabin?.subtitle || "등석 객실과 시설들의 실제 모습"}`;
    }

    if (galleryImages.length === 0) {
      console.error(`클래스 ${option.class}의 이미지가 없습니다.`);
      return;
    }

    setSelectedGallery(galleryImages);
    setGalleryTitle(title);
    setGallerySubtitle(subtitle);
    setGalleryOpen(true);
  };

  const handlePriceUpdate = async () => {
    await fetchExchangeRates();
  };

  return (
    <>
      <Dialog open={isTicketModalOpen} onOpenChange={setIsTicketModalOpen}>
        <DialogTrigger asChild>
          {selectedTicket ? (
            <div
              className="w-full h-32 border-slate-600 bg-slate-800/50 text-white hover:bg-slate-700 rounded-xl border p-4 cursor-pointer transition-all duration-200"
              onClick={() => setIsTicketModalOpen(true)}
            >
              <div className="flex items-center justify-between h-full">
                <div className="flex items-center space-x-3">
                  {getClassIcon(selectedTicket.class, selectedTicket.name)}
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {selectedTicket.name}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {selectedTicket.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-white">
                    {selectedTicket.originalPrice}
                  </div>
                  <div className="text-sm text-blue-400">
                    {selectedTicket.usdPrice}
                  </div>
                  <div className="text-sm text-green-400">
                    {formatCurrency(convertToCurrency(getUsdPrice(selectedTicket.usdPrice), "KRW"), "KRW")}
                  </div>
                  <div className="text-sm text-yellow-400">
                    {formatCurrency(convertToCurrency(getUsdPrice(selectedTicket.usdPrice), "JPY"), "JPY")}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePriceUpdate();
                    }}
                    className={`flex items-center space-x-1 mt-1 hover:bg-yellow-400/20 px-2 py-1 rounded transition-colors ${
                      loading ? "opacity-50" : ""
                    }`}
                    disabled={loading}
                  >
                    <RefreshCw
                      className={`w-3 h-3 text-yellow-400 ${
                        loading ? "animate-spin" : ""
                      }`}
                    />
                    <span className="text-xs text-yellow-400">
                      {loading ? predictText?.ticketModal?.updating || "업데이트 중..." : predictText?.ticketModal?.priceUpdate || "가격 업데이트"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Button
              type="button"
              variant="outline"
              className="w-full h-32 border-slate-600 bg-slate-800/50 text-white hover:bg-slate-700"
            >
              <div className="flex items-center space-x-2">
                <Ticket className="w-5 h-5" />
                <span>{predictText?.ticketModal?.selectTicket || "탑승권을 선택하세요"}</span>
              </div>
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="max-w-7xl w-[95vw] max-h-[90vh] overflow-y-auto bg-slate-900 border-slate-700">
          <button
            onClick={() => setIsTicketModalOpen(false)}
            className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground bg-slate-800 hover:bg-slate-700 p-2"
          >
            <X className="h-4 w-4 text-white" />
            <span className="sr-only">{predictText?.ticketModal?.closeButton || "닫기"}</span>
          </button>

          <DialogHeader>
            <DialogTitle className="text-xl md:text-2xl text-white flex items-center space-x-2">
              <Ship className="w-6 h-6" />
              <span>{predictText?.ticketModal?.title || "타이타닉호 탑승권 선택"}</span>
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {predictText?.ticketModal?.description || "1912년 4월 10일 출항 | 사우샘프턴 → 뉴욕"}
              <br />
              <span className="text-yellow-400 text-sm">
                {predictText?.ticketModal?.priceInfo || "💰 파운드: 1912년 당시 가격 | 달러: 2025년 기준 가치 | 원화/엔화: 실시간 환율"}
              </span>
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 mt-6">
            {fareOptionsData.map((option) => {
              const usdPrice = getUsdPrice(option.usdPrice);
              const krwPrice = convertToCurrency(usdPrice, "KRW");
              const jpyPrice = convertToCurrency(usdPrice, "JPY");

              return (
                <div
                  key={option.name}
                  className={`relative p-8 h-96 rounded-xl border backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg cursor-pointer ${getClassBgColor(
                    option.class,
                    option.name
                  )}`}
                  onClick={() => handleTicketSelect(option)}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      {getClassIcon(option.class, option.name)}
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {option.name}
                        </h3>
                        <p className="text-slate-400 text-sm">
                          {option.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {option.originalPrice}
                      </div>
                      <div className="text-sm text-blue-400">
                        {option.usdPrice}
                      </div>
                      <div className="text-sm text-green-400">
                        {formatCurrency(krwPrice, "KRW")}
                      </div>
                      <div className="text-sm text-yellow-400">
                        {formatCurrency(jpyPrice, "JPY")}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                                         <div className="flex items-center space-x-2 text-sm text-slate-400">
                       <Star className="w-4 h-4 text-yellow-400" />
                       <span>{predictText?.ticketModal?.facilities || "시설 및 서비스"}</span>
                     </div>

                    <div className="pl-6 space-y-2">
                      {option.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-3 text-sm text-slate-400"
                        >
                          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-600/50 mt-4 pt-4">
                    <div className="flex space-x-3">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTicketSelect(option);
                        }}
                        className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
                      >
                                                 <Check className="w-4 h-4 mr-2" />
                         {predictText?.ticketModal?.selectButton || "선택하기"}
                      </Button>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGalleryOpen(option);
                        }}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                      >
                                                 <Camera className="w-4 h-4 mr-2" />
                         {predictText?.ticketModal?.viewPhotos || "실제사진"}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>

      <ImageGallery
        galleryOpen={galleryOpen}
        setGalleryOpen={setGalleryOpen}
        selectedGallery={selectedGallery}
        title={galleryTitle}
        subtitle={gallerySubtitle}
      />
    </>
  );
};

export default TicketSelectionModal;
