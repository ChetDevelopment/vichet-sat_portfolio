import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SAT VICHET | Full-Stack Web Developer",
  description: "Full-Stack Web Developer passionate about modern applications, backend systems, and exceptional user experiences. Specializing in Laravel, Vue.js, Next.js, and TypeScript.",
  keywords: [
    "SAT VICHET",
    "Full-Stack Developer",
    "Web Developer",
    "Laravel",
    "Vue.js",
    "Next.js",
    "TypeScript",
    "Cambodia",
    "Phnom Penh",
    "Portfolio",
    "Web Development",
    "Frontend",
    "Backend",
  ],
  authors: [{ name: "SAT VICHET" }],
  creator: "SAT VICHET",
  openGraph: {
    title: "SAT VICHET | Full-Stack Web Developer",
    description: "Full-Stack Web Developer passionate about modern applications, backend systems, and exceptional user experiences.",
    type: "website",
    locale: "en_US",
    siteName: "SAT VICHET Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAT VICHET | Full-Stack Web Developer",
    description: "Full-Stack Web Developer passionate about modern applications, backend systems, and exceptional user experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
