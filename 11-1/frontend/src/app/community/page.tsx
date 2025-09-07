"use client";

import { useState, useCallback, useEffect } from "react";
import Navbar from "@/Components/Layout/Navbar/Navbar";
import Footer from "@/Components/Layout/Footer/Footer";

import { CommunityHeader } from "@/Components/Sections/Community";
import FilterControls from "@/Components/Sections/Community/FIlterControls";
import PredictionGrid from "@/Components/Sections/Community/PredictionGrid";
import Pagination from "@/Components/Sections/Community/Pagination";

import { useCommunity } from "@/Hooks/useCommunity";

export default function CommunityPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const {
    predictions,
    totalPages,
    totalCount,
    loading,
    error,
    fetchPredictions,
  } = useCommunity();

  useEffect(() => {
    fetchPredictions(currentPage, filter, sortBy, "");
  }, [currentPage, filter, sortBy, fetchPredictions]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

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
            totalCount={totalCount}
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
                predictions={predictions}
                loading={loading}
                filter={filter}
              />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                hasPrev={currentPage > 1}
                hasNext={currentPage < totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
