"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import LoadingScreen from "@/Components/Common/LoadingScreen/LoadingScreen";
import Navbar from "@/Components/Layout/Navbar/Navbar";
import Hero from "@/Components/Sections/Hero/Hero";
import About from "@/Components/Sections/About/About";
import Disaster from "@/Components/Sections/Disaster/Disaster";
import Footer from "@/Components/Layout/Footer/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  return (
    <>
      <LoadingScreen
        isLoading={isLoading}
        onLoadingComplete={() => setIsLoading(false)}
        title="Survive the Titanic"
        subtitle="로딩 중..."
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen bg-black"
      >
        <Navbar />
        <main className="overflow-hidden">
          <Hero />
          <About />
          <Disaster />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
