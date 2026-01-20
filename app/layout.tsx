import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import ClientErrorReporter from "@/components/ClientErrorReporter";

const montserrat = Montserrat({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap", // Optimize font loading, reduce preload warnings
});

export const metadata: Metadata = {
  title: {
    default: "IKSoft",
    template: "%s • IKSoft",
  },
  description:
    "IKSoft; müşteri, danışman ve aday akışlarını tek panelde yöneten işe alım ve operasyon platformudur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${montserrat.variable} antialiased`}
        suppressHydrationWarning
      >
        <ClientErrorReporter />
        {children}
      </body>
    </html>
  );
}
