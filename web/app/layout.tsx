import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "PausePair · A Moment Together",
  icons: { icon: "/art/mark.svg" },
  description:
    "Take a short break alone or invite a classmate to join you without sharing how you feel.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
