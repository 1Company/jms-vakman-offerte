import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SnelOfferte - Offertes in 5 Minuten",
  description: "Maak professionele offertes onderweg. Templates per vakgebied. Direct delen.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
