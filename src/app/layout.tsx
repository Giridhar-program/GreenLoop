import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenLoop — Act Green. Earn More. Loop It Forward.",
  description: "A green community & reward economy platform where eco-friendly actions earn real points redeemable at local sustainable businesses.",
  keywords: ["sustainability", "eco", "green", "rewards", "community", "carbon footprint"],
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
