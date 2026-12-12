
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LombaIn Admin",
  description: "Dashboard administrasi platform LombaIn",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
