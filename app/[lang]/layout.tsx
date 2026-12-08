import { Providers } from "@/app/[lang]/providers";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Metadata } from "next";
import { ReactNode, Suspense } from "react";
import "./globals.css";

type Props = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),

  title: {
    default: "Next.js",
    template: "{title} | {url}",
  },

  description: "Learning News and Web Development",

  openGraph: {
    type: "article",
    siteName: "Next.js",
    locale: "fa_IR",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params;
  const isPersian = lang === "fa";

  return (
    <html
      lang={lang}
      dir={isPersian ? "rtl" : "ltr"}
      // className=""
      className={"${vazirmatn.variable} h-full antialiased"}
    >
      <body
        className={"min-h-full flex flex-col bg-background text-foreground"}
      >
        <Suspense fallback={<div className="h-16 animate-pulse bg-muted" />}>
          <Header />
        </Suspense>
        <main className="flex-1 w-full container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Providers>{children}</Providers>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
