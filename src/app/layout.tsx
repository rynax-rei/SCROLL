import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "SCROLL — Learn at scroll speed",
  description: "Turn any topic into a short, visual learning experience."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
