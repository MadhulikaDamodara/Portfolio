import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "D.L. Madhulika | Portfolio",
  description: "Information Technology undergraduate passionate about AI/ML, software engineering, and data analytics. IEEE WIE Vice Chair & Research Paper Author.",
  openGraph: {
    title: "D.L. Madhulika | Portfolio",
    description: "IT Student · AI/ML · Full-Stack · IEEE WIE Vice Chair",
    url: "https://madhulikadamodara.netlify.app/",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%230ea5e9'/%3E%3Ctext x='50' y='68' font-family='Poppins,Arial,sans-serif' font-size='52' font-weight='800' fill='white' text-anchor='middle'%3EM%3C/text%3E%3C/svg%3E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
