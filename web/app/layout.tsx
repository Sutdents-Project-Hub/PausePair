import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "PausePair｜一起歇",
  icons: { icon: "/art/mark.svg" },
  description:
    "不用解釋，也可以一起歇一下。A little break, a little company. 私人的雙語課間休息工具。",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
