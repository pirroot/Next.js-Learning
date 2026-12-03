"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export default function Modal({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
      onClick={() => router.back()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-xl rounded-2xl bg-background p-6 shadow-xl text-foreground border border-border"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={() => router.back()}
          aria-label="Close"
          className="absolute end-4 top-4 rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        {children}
      </div>
    </div>
  );
}
