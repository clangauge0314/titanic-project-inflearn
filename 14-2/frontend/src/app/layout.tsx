import type { Metadata, Viewport } from "next";
import "@/Styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "내가 타이타닉에 탔다면?! - 메인페이지",
    description: "AI 생존 확률 예측 웹 서비스",
    keywords: ["타이타닉", "AI", "생존 예측", "머신러닝", "PyTorch", "React", "FastAPI", "타이타닉 재난", "커뮤니티", "예측 결과", "관리자"],
    authors: [{ name: "Team Dakgangjung" }],
    creator: "Team Dakgangjung",
    publisher: "Team Dakgangjung",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: "/",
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
      "page-type": "main",
      "content-type": "ai-service",
      "target-audience": "general",
      "service-category": "machine-learning",
      "titanic-data": "historical",
      "prediction-feature": "survival-rate",
      "community-feature": "user-predictions",
      "admin-feature": "content-management",
      "tech-stack": "pytorch-react-fastapi",
      "language-support": "korean",
    },
  };
}

export function generateViewport(): Viewport {
  return {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    themeColor: "#000000",
    colorScheme: "dark",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
