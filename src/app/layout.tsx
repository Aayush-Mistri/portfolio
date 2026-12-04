import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aayush Mistri | AI Engineer",
  description: "AI Engineer and backend developer building useful, reliable products.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%230a0a0a'/><circle cx='50' cy='50' r='25' fill='none' stroke='%23ffffff' stroke-width='6'/><circle cx='41' cy='41' r='7' fill='%23ffffff'/></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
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