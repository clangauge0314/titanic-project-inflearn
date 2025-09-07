export default function LoadingState() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-lg text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-4"></div>
        <p>커뮤니티 상세 정보를 불러오는 중...</p>
      </div>
    </div>
  );
}
