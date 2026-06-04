import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Reckoning Room - red-team your product idea",
  description:
    "Stress-test your product idea against a panel of evidence-grounded AI users before you build a single screen. Objections, confusion points, and a build / refine / rethink verdict in under a minute.",
  keywords: [
    "product validation",
    "synthetic users",
    "red team",
    "idea validation",
    "product management",
  ],
  authors: [{ name: "Aryan Choudhary" }],
  openGraph: {
    title: "Reckoning Room",
    description:
      "Red-team your product idea against a panel of AI users before you build.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0c0a",
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('reckoning_room_theme');
    var theme = stored ? stored : 'dark';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ToastProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
