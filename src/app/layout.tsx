import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import CursorGlow from "@/components/layout/CursorGlow";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CommandPalette from "@/components/layout/CommandPalette";
import Loader from "@/components/layout/Loader";
import ThemeProvider from "@/components/layout/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://mukulchauhan.dev"),
  title: "Mukul Chauhan — AI Developer & Machine Learning Enthusiast",
  description:
    "Portfolio of Mukul Chauhan, an AI developer specializing in machine learning, deep learning and Python. Explore projects including a deepfake detector and a house price predictor.",
  keywords: [
    "Mukul Chauhan",
    "AI Developer",
    "Machine Learning Engineer",
    "Python Developer",
    "Deepfake Detector",
    "Portfolio",
  ],
  authors: [{ name: "Mukul Chauhan" }],
  openGraph: {
    title: "Mukul Chauhan — AI Developer & Machine Learning Enthusiast",
    description:
      "Portfolio of Mukul Chauhan, an AI developer specializing in machine learning, deep learning and Python.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mukul Chauhan — AI Developer",
    description: "AI Developer & Machine Learning Enthusiast",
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
        className="antialiased bg-base text-primary selection:bg-indigo-500/30 selection:text-white"
      >
        <ThemeProvider>
          <Loader />
          <ScrollProgress />
          <CursorGlow />
          <CommandPalette />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
