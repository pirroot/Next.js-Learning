import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params;

  const isPersian = lang === "fa";

  return (
    <html lang="{lang}" dir={isPersian ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}
