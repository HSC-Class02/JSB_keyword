import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "대한민국 대장암 통계 대시보드",
  description: "국가암정보센터 및 공개 통계 기반 대장암 발생·생존·사망 통계"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}