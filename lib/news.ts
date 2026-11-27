import { cacheLife } from "next/cache";

export async function getLatestNews() {
  "use cache";

  cacheLife("minutes");

  return prisma.news.findMany({
    where: {
      published: true,
    },
    orderBy: { published: "desc" },
    take: 10,
  });
}
