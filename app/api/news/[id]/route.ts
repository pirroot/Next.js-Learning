import prisma from "@/lib/prisma";
import { patchNewsSchema } from "@/lib/validations/news";
import { NextResponse } from "next/server";

type Context = {
  params: Promise<{ id: string }>;
};

const PUT = async (request: Request, { params }: Context) => {
  const { id } = await params;
  const body = await request.json();

  const news = await prisma.news.update({
    where: { id },
    data: body,
  });

  return NextResponse.json(news);
};

const PATCH = async (request: Request, { params }: Context) => {
  const { id } = await params;
  const body = await request.json();
  const validation = patchNewsSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }
  const news = await prisma.news.update({
    where: {
      id: Number(id),
    },
    data: { ...validation.data },
  });

  return NextResponse.json(news);
};

const DELETE = async (request: Request, { params }: Context) => {
  const { id } = await params;

  await prisma.news.delete({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json({
    message: "News deleted successfully",
  });
};

export { DELETE, PATCH, PUT };
