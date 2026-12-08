import prisma from "@/lib/prisma";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL!;

  const news = await prisma.news.findMany({
    select: {
      id: true,
      createdAt: true,
    },
  });

  return [
    {
      url: baseUrl,
      changeFrequency: "daily",
      priority: 1,
    },

    ...news.map((item) => ({
      url: `${baseUrl}/news/${item.id}`,
      lastModified: item.createdAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
