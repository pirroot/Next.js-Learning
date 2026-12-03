"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ChangeEvent } from "react";

const categories = [
  { value: "all", label: "All" },
  { value: "tech", label: "Tech" },
  { value: "sport", label: "Sport" },
];

export default function NewsFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateQuery(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    value ? params.set(key, value) : params.delete(key);

    router.push(
      params.toString() ? `${pathname}?${params.toString()}` : pathname,
      { scroll: false },
    );
  }

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    updateQuery("sort", event.target.value);
  };

  const currentCategory = searchParams.get("category") || "all";
  const currentSort = searchParams.get("sort") || "";

  return (
    <section
      dir="rtl"
      className="flex flex-col items-start justify-between gap-3 rounded-xl border border-border bg-muted/30 p-3 sm:flex-row sm:items-center"
    >
      <div className="flex flex-wrap items-center gap-2">
        {categories.map(({ value, label }) => {
          const active = currentCategory === value;
          return (
            <button
              key={value}
              onClick={() => updateQuery("category", value)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground border border-border"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <select
        name="sort"
        value={currentSort}
        onChange={handleSortChange}
        className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 sm:w-auto"
      >
        <option value="">Default</option>
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
      </select>
    </section>
  );
}
