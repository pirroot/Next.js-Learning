import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ReactNode, Suspense } from "react";
import "./globals.css";

type Props = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params;
  const isPersian = lang === "fa";

  return (
    <html
      lang={lang}
      dir={isPersian ? "rtl" : "ltr"}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Suspense fallback={<div className="h-16 animate-pulse bg-muted" />}>
          <Header />
        </Suspense>
        <main className="flex-1 w-full container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
