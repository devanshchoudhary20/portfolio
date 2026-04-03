import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devansh Choudhary — Portfolio",
  description: "Full Stack Developer & Software Engineer. Building things that millions of people use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
