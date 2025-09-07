import Link from "next/link";
import { Button } from "@/Components/ui/button";

const DesktopNav = () => {
  return (
    <div className="hidden md:flex items-center space-x-6">
      <Link
        href="/"
        className="text-slate-300 hover:text-slate-100 transition-colors"
      >
        홈
      </Link>
      <Link
        href="/community"
        className="text-slate-300 hover:text-slate-100 transition-colors"
      >
        커뮤니티
      </Link>

      <Button
        asChild
        size="sm"
        className="bg-red-500 hover:bg-red-600 text-white shadow-lg"
      >
        <Link href="/predict">예측하기</Link>
      </Button>
    </div>
  );
};

export default DesktopNav;
