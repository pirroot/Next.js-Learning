import prisma from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";

const getLatestNews = async () => {
  "use cache";
  cacheLife("hours");
  cacheTag("news");

  return prisma.news.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });
};

const getOneNews = async (id: string) => {
  "use cache";
  cacheLife("minutes");
  cacheTag(`news-${id}`);

  return prisma.news.findFirst({
    where: { id },
  });
};

const deleteNews = async (id: string) => {
  const item = await prisma.news.delete({
    where: { id },
  });

  return item;
};

export { deleteNews, getLatestNews, getOneNews };
