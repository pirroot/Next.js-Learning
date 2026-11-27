import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params;

  const isPersian = lang === "fa";

  return (
    <html
      lang="{lang}"
      dir={isPersian ? "rtl" : "ltr"}
      className="h-full antialiased container mx-auto"
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
