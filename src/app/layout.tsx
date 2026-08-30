import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vikash Kumar Singh — Full-Stack Developer Portfolio",
  description:
    "Interactive Windows 11 themed portfolio of Vikash Kumar Singh — Full-Stack Developer skilled in the MERN stack, REST APIs, and AI/ML-powered solutions.",
  keywords: [
    "Vikash Kumar Singh",
    "Full-Stack Developer",
    "Portfolio",
    "MERN Stack",
    "React",
    "Next.js",
    "Node.js",
    "JavaScript",
    "Windows 11",
  ],
  openGraph: {
    title: "Vikash Kumar Singh — Full-Stack Developer Portfolio",
    description:
      "Explore Vikash Kumar Singh's interactive Windows 11 themed portfolio featuring projects, skills, and experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#202020] text-white antialiased">{children}</body>
    </html>
  );
}
