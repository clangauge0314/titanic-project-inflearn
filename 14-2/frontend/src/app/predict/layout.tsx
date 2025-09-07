import React from "react";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "타이타닉 생존 확률 예측 - Survive The Titanic",
    description: "승객 정보를 입력하여 AI가 예측한 생존 확률을 확인해보세요",
    keywords: ["타이타닉 생존 예측", "AI 예측", "머신러닝", "생존 확률", "타이타닉 데이터", "PyTorch", "예측"],
    authors: [{ name: "Team Dakgangjung" }],
    creator: "Team Dakgangjung",
    publisher: "Team Dakgangjung",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: "/predict",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
    classification: "AI Machine Learning Service",
    referrer: "origin-when-cross-origin",
    other: {
      "page-type": "prediction",
      "content-type": "ai-prediction",
      "target-audience": "general",
      "service-category": "machine-learning",
      "titanic-data": "historical",
      "prediction-feature": "survival-rate",
      "tech-stack": "pytorch-react-fastapi",
      "language-support": "korean",
    },
  };
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {children}
    </section>
  );
}
