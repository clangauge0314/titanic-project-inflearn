import React from "react";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "커뮤니티 예측 결과 - Survive The Titanic",
    description: "다른 사용자들의 타이타닉 생존 예측 결과를 확인해보세요",
    keywords: ["타이타닉 커뮤니티", "생존 예측 결과", "사용자 예측", "AI 분석", "타이타닉 데이터", "커뮤니티"],
    authors: [{ name: "Team Dakgangjung" }],
    creator: "Team Dakgangjung",
    publisher: "Team Dakgangjung",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: "/community",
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
      "page-type": "community",
      "content-type": "user-predictions",
      "target-audience": "general",
      "service-category": "machine-learning",
      "titanic-data": "historical",
      "community-feature": "user-predictions",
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
