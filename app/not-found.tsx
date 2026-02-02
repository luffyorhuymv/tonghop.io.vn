import Link from "next/link";
import { Home, Search } from "lucide-react";

export const metadata = {
  title: "Không tìm thấy trang | MultiHub",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 mx-auto mb-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
          <Search className="w-12 h-12 text-primary-600 dark:text-primary-400" />
        </div>
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Không tìm thấy trang
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-colors"
        >
          <Home className="w-5 h-5 mr-2" />
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}
