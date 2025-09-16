import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../public/global.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Catur Teguh Ok - Resume",
  description: "Professional resume and portfolio of Catur Teguh Ok",
  keywords: "resume, portfolio, developer, software engineer",
  authors: [{ name: "Catur Teguh Ok" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
