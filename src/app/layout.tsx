import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whitestone Studio | Luxury Interiors",
  description:
    "Whitestone Studio — designing timeless interiors that feel deeply lived in. Refined residential spaces through material clarity, architectural balance, and intentional detail.",
  keywords: [
    "Whitestone Studio",
    "luxury interiors",
    "interior design",
    "residential design",
    "architectural interiors",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>◇</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-[#0D4A3F] text-[#F2EDE5] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
