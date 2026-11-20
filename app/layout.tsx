import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jency.dev"),
  title: "Jency Fultariya | Backend-Focused Software Engineer",
  description:
    "Backend-Focused Software Engineer specializing in PHP, Laravel, MySQL, RESTful APIs, Multi-Tenant Architecture, and modern web applications.",
  keywords: [
    "Jency Fultariya",
    "Software Engineer",
    "Backend Developer",
    "PHP Developer",
    "Laravel Developer",
    "Full Stack Developer",
    "REST API",
    "Multi-Tenant Architecture",
    "React.js",
    "Next.js",
  ],
  authors: [{ name: "Jency Fultariya" }],
  creator: "Jency Fultariya",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jency.dev",
    title: "Jency Fultariya | Backend-Focused Software Engineer",
    description:
      "Backend-Focused Software Engineer specializing in PHP, Laravel, MySQL, RESTful APIs, and Multi-Tenant Architecture.",
    siteName: "Jency Fultariya Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jency Fultariya - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jency Fultariya | Backend-Focused Software Engineer",
    description:
      "Backend-Focused Software Engineer building scalable backend systems & intelligent web applications.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#101426] text-white selection:bg-[#773CE5]/30 selection:text-[#B99AFF]">
        {children}
      </body>
    </html>
  );
}
