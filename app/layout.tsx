import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "H2O Barista — вода без минералов для утюгов и увлажнителей",
  description:
    "Деминерализованная вода H2O Barista для паровых утюгов, отпаривателей и увлажнителей воздуха. Меньше накипи, чище пар и дольше срок службы техники.",
  keywords: [
    "H2O Barista",
    "вода для утюга",
    "вода для увлажнителя",
    "без накипи",
    "деминерализованная вода",
  ],
  openGraph: {
    title: "H2O Barista — чистая вода для техники",
    description:
      "Без минералов. Без накипи. Для утюгов, отпаривателей и увлажнителей воздуха.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071d35",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
