import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K-Means Clustering: A Visual Simulation",
  description: "Interactive 12-slide K-Means clustering simulation for commerce faculty",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0F1B2D] overflow-hidden">
        {children}
      </body>
    </html>
  );
}
