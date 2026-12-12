import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { BottomNav, Header } from "@/components/Header";
import { HtmlLang } from "@/components/HtmlLang";
import { T } from "@/components/T";
import { SITE_NAME } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME} · Canteens, menus & ratings`, template: `%s · ${SITE_NAME}` },
  description: "Browse every XMUM canteen, see dishes and prices, and read honest ratings from students and staff.",
  appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#f97316", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-hidden bg-stone-50 text-stone-900">
        <HtmlLang />
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="mt-16 border-t border-stone-200 bg-white pb-20 md:pb-0">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-stone-500 sm:flex-row sm:justify-between">
            <p>
              <T k="footer.project" vars={{ site: SITE_NAME }} />
            </p>
            <p>
              <T k="footer.demo" />
            </p>
          </div>
        </footer>
        <BottomNav />
      </body>
    </html>
  );
}
