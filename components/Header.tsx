"use client";

import { UserIcon } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

const li_class = "font-bold text-xl hover:text-gray-300";

const links = [
  { href: "news", label: "News" },
  { href: "news/add", label: "Add News" },
  { href: "video", label: "Video" },
  { href: "magazine", label: "Magazine" },
  { href: "contact", label: "Contact" },
  { href: "about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const { lang } = useParams<{ lang: string }>();

  return (
    <nav className="flex justify-between items-center p-5">
      <ul className="flex items-center gap-5">
        {links.map(({ href, label }) => {
          const full = `/${lang}/${href}`;
          const active = pathname === full || pathname.startsWith(full + "/");
          return (
            <li key={href}>
              <Link
                href={full}
                className={`${active ? "text-gray-300" : "text-gray-500"} ${li_class}`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div>
        <Link
          href={`/${lang}/login`}
          className="bg-blue-600 rounded-2xl px-5 py-2 hover:bg-blue-500 duration-300 flex gap-2 items-center"
        >
          Login
          <UserIcon className="w-6 h-6" />
        </Link>
      </div>
    </nav>
  );
}
