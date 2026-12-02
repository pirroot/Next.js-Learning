import prisma from "@/lib/prisma";
import { cacheLife } from "next/cache";

export async function getLatestNews() {
  "use cache";

  cacheLife("minutes");

  return prisma.news.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });
}
