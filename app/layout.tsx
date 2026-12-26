import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { InlineScript } from "./components/inline-script";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-variable.woff2",
  weight: "100 900",
  variable: "--font-geist",
});

const archivo = localFont({
  src: "./fonts/archivo-expanded-800.woff2",
  weight: "800",
  variable: "--font-archivo",
});

const title = "Colm Nkposong | Data science and tech consulting";
const description =
  "Colm Nkposong is a master's student at the University of Washington, looking for a summer 2027 internship in data science or tech consulting.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

const applySettings = `(function(){var r=document.documentElement,t,m;try{t=localStorage.getItem("theme");m=localStorage.getItem("motion")}catch(e){}r.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";r.dataset.motion=m==="off"?"off":"on"})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${archivo.variable}`}
      data-theme="light"
      data-motion="on"
      suppressHydrationWarning
    >
      <body>
        <InlineScript html={applySettings} />
        {children}
      </body>
    </html>
  );
}
