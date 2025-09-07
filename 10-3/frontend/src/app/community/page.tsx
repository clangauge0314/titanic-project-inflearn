"use client";

import { useState, useCallback } from "react";
import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";

import { CommunityHeader } from "@/Components/Sections/Community";
import FilterControls from "@/Components/Sections/Community/FIlterControls";
import PredictionGrid from "@/Components/Sections/Community/PredictionGrid";

export default function CommunityPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const loading = false;
  const error = false;

  const handleFilterChange = useCallback((newFilter: string) => {
    setFilter(newFilter);
    setCurrentPage(1);
    setSortBy("newest");
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <CommunityHeader />

          <FilterControls
            filter={filter}
            onFilterChange={handleFilterChange}
            totalCount={100}
          />

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-red-400">
                데이터를 불러오는 중 오류가 발생했습니다.
              </p>
            </div>
          ) : (
            <>
              <PredictionGrid
                predictions={[]}
                loading={loading}
                filter={filter}
              />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
