import type { Metadata } from "next";
import { Poppins, Teko } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteProvider } from "@/components/SiteContext";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const teko = Teko({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-teko",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Top Real Estate Developers & Builders in Nashik | Patil Group",
  description:
    "Patil Group is one of Nashik's top builders and developers with over thirty five years of expertise in building luxurious residential projects.",
  icons: {
    icon: "/images/favicon.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${teko.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('patil-theme-v2');if(t==='day'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#b19777] selection:text-white">
        <ThemeProvider>
          <SiteProvider>{children}</SiteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
