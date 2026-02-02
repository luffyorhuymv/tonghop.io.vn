import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "MultiHub - Nền tảng kiến thức đa lĩnh vực",
    template: "%s | MultiHub",
  },
  description: "MultiHub là nền tảng tổng hợp kiến thức đa lĩnh vực: Công nghệ, Kinh doanh, Thiết kế, Marketing và phát triển bản thân.",
  keywords: ["công nghệ", "kinh doanh", "thiết kế", "marketing", "phát triển bản thân", "blog", "portal"],
  authors: [{ name: "MultiHub Team" }],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://multihub.vn",
    siteName: "MultiHub",
    title: "MultiHub - Nền tảng kiến thức đa lĩnh vực",
    description: "MultiHub là nền tảng tổng hợp kiến thức đa lĩnh vực: Công nghệ, Kinh doanh, Thiết kế, Marketing và phát triển bản thân.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MultiHub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MultiHub - Nền tảng kiến thức đa lĩnh vực",
    description: "MultiHub là nền tảng tổng hợp kiến thức đa lĩnh vực.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100`}>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
