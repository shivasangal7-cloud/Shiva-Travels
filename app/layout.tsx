import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shiva Travels | Discover Himachal Pradesh",
  description: "Explore Himachal Pradesh with curated holiday packages, hotels and local travel experiences."
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
