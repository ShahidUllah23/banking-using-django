// app/layout.tsx
import type { Metadata } from "next";
import { Inter, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

// ✅ Correct usage: "weight", not "weights"
const ibmPlexSerif = IBM_Plex_Serif({
  variable: "--font-ibm-plex-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // optional but good for flexibility
});

export const metadata: Metadata = {
  title: "Horizon",
  description: "Horizon is a Modern Banking Platform for the Next Generation.",
  icons: {
    icon: "/icons/logo.svg", // ensure /public/icons/logo.svg exists
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Option B: use CSS variables mapped in Tailwind (recommended) */}
      <body
        className={`${inter.variable} ${ibmPlexSerif.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
