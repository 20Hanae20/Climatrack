import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Navbar } from "@/components/layout/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Système de Gestion de Présence Scolaire",
  description: "Application complète de gestion de présence avec reconnaissance faciale, chatbot intelligent et tableau de bord pour enseignants",
  keywords: ["présence", "école", "reconnaissance faciale", "chatbot", "éducation", "gestion"],
  authors: [{ name: "School Management System" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Système de Gestion de Présence Scolaire",
    description: "Automatisation de la gestion des présences avec reconnaissance faciale et chatbot intelligent",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Système de Gestion de Présence Scolaire",
    description: "Automatisation de la gestion des présences avec reconnaissance faciale et chatbot intelligent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-foreground`}
      >
        <div className="min-h-screen">
          <Navbar />
          <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
