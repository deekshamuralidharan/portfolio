import "./globals.css";
import Navbar from "../components/Navbar";
import type { ReactNode } from "react";

export const metadata = {
  title: "Deeksha Portfolio",
  description: "Full Stack PERN Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen bg-[#FAFAFA]">
          {children}
        </main>
      </body>
    </html>
  );
}
