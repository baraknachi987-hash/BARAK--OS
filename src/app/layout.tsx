import type { Metadata } from "next";
import NextTopLoader from 'nextjs-toploader';
import { Background } from "@/components/layout/Background";
import "./globals.css";

export const metadata: Metadata = {
  title: "BARAK OS",
  description: "Advanced futuristic AI operating system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Roboto+Mono:wght@100..700&display=swap" rel="stylesheet" />
      </head>
      <body className={`antialiased font-sans text-white h-screen w-screen overflow-hidden flex flex-col relative`}>
        <NextTopLoader
          color="#00f3ff"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #00f3ff,0 0 5px #00f3ff"
        />
        <Background />
        {children}
      </body>
    </html>
  );
}
