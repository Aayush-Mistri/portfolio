import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aayush Mistri | AI Engineer",
  description: "AI Engineer and backend developer building useful, reliable products.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%23121110'/><path d='M48 38C41 27 34 25 25 23M52 38C60 26 68 22 78 22' fill='none' stroke='%238b9a46' stroke-width='7' stroke-linecap='round'/><path d='M45 42c-14 0-24 10-24 24 0 13 9 22 22 22 11 0 19-8 19-19 0-15-7-27-17-27Z' fill='%23b51421'/><path d='M55 42c14 0 24 10 24 24 0 13-9 22-22 22-11 0-19-8-19-19 0-15 7-27 17-27Z' fill='%23d82632'/><circle cx='36' cy='57' r='5' fill='%23f05a62' opacity='.55'/></svg>",
  },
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
