import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vinit Kumar — Frontend Agent Benchmark",
  description:
    "A personal benchmark suite that runs leading coding models against the same real frontend build specs.",
};

const themeBoot = `(function(){try{var t=localStorage.getItem('bench-theme')||'light';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
