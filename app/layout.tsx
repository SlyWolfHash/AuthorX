import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Author X | The Lens Being Built",
  description:
    "A six-book intellectual architecture for truth, attack, transformation, stability, analysis, and civilization-scale examination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
