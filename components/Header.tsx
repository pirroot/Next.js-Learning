"use client";

import { UserIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const li_class = "font-bold text-xl hover:text-gray-300";
export default function Header() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center p-5 ">
      <ul className="flex items-center gap-5">
        <li>
          <Link
            href={"/news"}
            className={`${pathname === "/news" ? "text-gray-300" : "text-gray-500"} li_class`}
          >
            News
          </Link>
        </li>
        <li>
          <Link
            href={"/video"}
            className={`${pathname === "/video" ? "text-gray-300" : "text-gray-500"} li_class`}
          >
            Video
          </Link>
        </li>
        <li>
          <Link
            href={"/magazine"}
            className={`${pathname === "/magazine" ? "text-gray-300" : "text-gray-500"} li_class`}
          >
            Magazine
          </Link>
        </li>
        <li>
          <Link
            href={"/contact"}
            className={`${pathname === "/contact" ? "text-gray-300" : "text-gray-500"} li_class`}
          >
            Contact
          </Link>
        </li>
        <li>
          <Link
            href={"/about"}
            className={`${pathname === "/about" ? "text-gray-300" : "text-gray-500"} li_class`}
          >
            Contact
          </Link>
        </li>
      </ul>
      <div>
        <Link
          href={"/"}
          className="bg-blue-600 rounded-2xl px-5 py-2 hover:bg-blue-500 duration-300 flex gap-2 items-center"
        >
          Login
          <UserIcon className="w-6 h-6" />
        </Link>
      </div>
    </nav>
  );
}
