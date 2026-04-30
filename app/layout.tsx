import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "绒绒星球宠物洗护店",
  description:
    "绒绒星球是一家专注宠物洗护、轻美容和舒缓护理的精品小店，为犬猫提供温柔安心的到店体验。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
