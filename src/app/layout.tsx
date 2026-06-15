import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unique Age Calculator",
  description: "A premium and unique age calculator that tracks your age down to the second.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
