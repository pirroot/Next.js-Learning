"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ChangeEvent } from "react";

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
    <section dir="rtl" className="flex justify-between gap-2 mt-4">
      <div className="flex justify-end gap-5">
        <button
          onClick={() => updateQuery("category", "all")}
          className="p-2 px-3 border-2 rounded-lg"
        >
          All
        </button>

        <button
          onClick={() => updateQuery("category", "tech")}
          className="p-2 px-3 border-2 rounded-lg"
        >
          Tech
        </button>

        <button
          onClick={() => updateQuery("category", "sport")}
          className="p-2 px-3 border-2 rounded-lg"
        >
          Sport
        </button>
      </div>

      <select
        name="sort"
        value={currentSort}
        className="p-1 px-2 border-2 rounded-lg"
        onChange={handleSortChange}
      >
        <option value="">Default</option>
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
      </select>
    </section>
  );
}
