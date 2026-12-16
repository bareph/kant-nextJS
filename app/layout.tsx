import type { Metadata } from "next";
import "@/app/globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: process.env.BLOG_NAME || "KANT Blog",
  description: "Next.js Blog 실습",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      {/* 모든 메뉴에서 공통적으로 표현하는 UI */}
      <body>
        <div
          className="flex items-center justify-between px-8 py-6 bg-sky-600
        border rounded-xs border-sky-500"
        >
          <h1 className="font-extrabold text-3xl text-sky-100">실습</h1>
          <nav
            className="text-sky-200 font-midium text-right
          text-shadow-xs"
          >
            <Link href="/">Home </Link>
            {" | "}
            <Link href="/posts"> 글 목록 </Link>
            {" | "}
            <Link href="/about"> 소개 </Link>
            {" | "}
            <Link href="/posts/new"> 글 작성 </Link>
          </nav>
        </div>
        {children}
      </body>
    </html>
  );
}
