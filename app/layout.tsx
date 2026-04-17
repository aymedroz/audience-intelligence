import type { Metadata } from "next";
import "./globals.css";
import { CommentsProvider } from "../context/CommentsContext";

export const metadata: Metadata = {
  title: "Ali Audience Intelligence",
  description: "Audience intelligence prototype for YouTube strategy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CommentsProvider>{children}</CommentsProvider>
      </body>
    </html>
  );
}