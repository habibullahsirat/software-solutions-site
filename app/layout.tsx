import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Texvian — IT & Technology Solutions",
  description: "Transform your business with next-generation technology solutions from Texvian.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
