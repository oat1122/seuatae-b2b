import type { Metadata } from "next";
import { Prompt, Sarabun } from "next/font/google"; // Import Sarabun เพิ่ม
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

// 1. Setup Font: Prompt (สำหรับหัวข้อ - ไม่มีหัว)
const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
  display: "swap",
});

// 2. Setup Font: Sarabun (สำหรับเนื้อหา - มีหัว อ่านง่าย)
const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sarabun",
  display: "swap",
});

export const metadata: Metadata = {
  title: "เสื้อแท้.com | โรงงานผลิตเสื้อยืดราคาส่ง มาตรฐานส่งออก",
  description: "รับผลิตและขายส่งเสื้อยืดคุณภาพสูง Cotton 100% ราคาส่งโรงงาน สำหรับแบรนด์และองค์กร",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${prompt.variable} ${sarabun.variable} font-sans antialiased min-h-screen flex flex-col bg-slate-50`}>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
