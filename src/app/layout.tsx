import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "600", "800"],
});

export const metadata: Metadata = {
  title: "Coffee Shop POS",
  description:
    "A modern web-based Point of Sale (POS) and food/beverage ordering system tailored for Coffee Shop operations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
