"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export default function Modal({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5"
      onClick={() => router.back()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-xl rounded-xl bg-white p-6 text-black"
        onClick={(event) => event.stopPropagation()}
      >
        <button onClick={() => router.back()}>بستن</button>

        {children}
      </div>
    </div>
  );
}
