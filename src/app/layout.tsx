import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vibe Coding — Кодинг как чистое творчество",
  description: "Vibe Coding — новый слой разработки. Забудь про синтаксис, погрузись в состояние потока и твори приложения силой мысли и правильного вайба.",
  keywords: ["Vibe Coding", "AI", "поток", "креативное кодирование", "React", "Three.js", "Next.js"],
  authors: [{ name: "Vibe Coding" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Vibe Coding — Кодинг как чистое творчество",
    description: "Поймай флоу. Твори приложения силой мысли и правильного вайба.",
    url: "https://chat.z.ai",
    siteName: "Vibe Coding",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vibe Coding",
    description: "Кодинг как чистое творчество.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
