"use client";

import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";

import { CommunityHeader } from "@/Components/Sections/Community";

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <CommunityHeader />
        </div>
      </main>

      <Footer />
    </div>
  );
}
