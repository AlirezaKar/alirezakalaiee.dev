import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { BackToTop } from "@/components/layout/BackToTop";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import "./globals.css";

const openSans = localFont({
  src: "../../public/fonts/OpenSans-Light.ttf",
  variable: "--font-open-sans",
  weight: "300",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alirezakalaiee.dev"),
  title: "Alireza Kalaiee | Portfolio",
  description:
    "Electrical Engineering Student @ K. N. Toosi University | Full-Stack Web Development",
  openGraph: {
    title: "Alireza Kalaiee | Portfolio",
    description:
      "Electrical Engineering Student @ K. N. Toosi University | Full-Stack Web Development",
    images: [{ url: "/images/me.png", width: 800, height: 1000, alt: "Alireza Kalaiee" }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full antialiased">
        <ThemeProvider>
          <ThemeToggle />
          <BackToTop />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
