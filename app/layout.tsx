import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nandini Tiwari | Front-End Developer",
  description:
    "Portfolio of Nandini Tiwari, a Front-End Developer building scalable Next.js and React applications.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:"dark"}catch(e){document.documentElement.dataset.theme="dark"}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
