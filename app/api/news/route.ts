import prisma from "@/lib/prisma";
import { createNewsSchema } from "@/lib/validations/news";
import { NextResponse } from "next/server";

const GET = async (request: Request) => {
  const { searchParams } = new URL(request.url);

  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 10);
  const q = searchParams.get("q")?.trim() ?? "";

  // اعتبارسنجی ورودی‌ها
  if (
    !Number.isSafeInteger(page) ||
    !Number.isSafeInteger(limit) ||
    page < 1 ||
    limit < 1 ||
    limit > 100
  ) {
    return NextResponse.json(
      { message: "Invalid page or limit" },
      { status: 400 },
    );
  }

  const skip = (page - 1) * limit;

  // شرط جستجو
  const where = q
    ? {
        title: {
          contains: q,
          mode: "insensitive" as const,
        },
      }
    : {};

  try {
    const [news, total] = await Promise.all([
      prisma.news.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.news.count({ where }),
    ]);

    return NextResponse.json({
      data: news,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
};

const POST = async (request: Request) => {
  const body = await request.json();
  const validation = createNewsSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        message: "Validation failed",
        errors: validation.error.flatten().formErrors,
      },
      { status: 400 },
    );
  }

  try {
    const news = await prisma.news.create({
      data: validation.data,
    });
    return NextResponse.json(news, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
};

// exported Api functions
export { GET, POST };
