import type { Metadata } from "next";
import { Noto_Sans_SC, DM_Sans } from "next/font/google";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-sc",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alan 王宇 - AI产品经理",
  description:
    "9年产品经验，专注AI教育产品设计。百度AI服务机器人、作业帮K12教育、个人AI家庭教育系统。",
  openGraph: {
    title: "Alan 王宇 - AI产品经理",
    description:
      "做过AI落地，做过教育产品，现在做自己孩子的AI成长系统。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${notoSansSC.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
