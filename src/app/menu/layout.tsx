import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Menu",
  description:
    "Explore the food and beverage menu at MUSE Café & Art, Palakkad.",
};

export default function MenuLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}