import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Тихе місце – найкраща кав’ярня в Шостці",
  description:
    "Відкрийте для себе «Тихе місце» у Шостці – затишна кав’ярня з ароматною кавою, свіжими десертами та комфортною атмосферою. Ідеальне місце для відпочинку та зустрічей.",
  keywords: [
    "Тихе місце",
    "кав’ярня Шостка",
    "кава Шостка",
    "десерти Шостка",
    "затишна кав’ярня",
    "найкраща кава",
    "місце для відпочинку",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
