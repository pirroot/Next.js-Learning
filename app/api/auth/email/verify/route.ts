import { NextResponse } from "next/server";
import { z } from "zod";

import { hashOtp } from "@/lib/auth/otp";
import prisma from "@/lib/prisma";

const schema = z.object({
  email: z
    .string()
    .email()
    .transform((v) => v.toLowerCase()),
  code: z.string().regex(/^\d{6}$/),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = schema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ message: "Invalid input" }, { status: 400 });
    }

    const { email, code } = result.data;

    const otp = await prisma.emailOtp.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" },
    });

    if (!otp || otp.expiresAt < new Date()) {
      return NextResponse.json(
        { message: "Invalid or expired code" },
        { status: 400 },
      );
    }

    if (otp.attempts >= 5) {
      await prisma.emailOtp.delete({
        where: { id: otp.id },
      });

      return NextResponse.json(
        { message: "Too many attempts" },
        { status: 429 },
      );
    }

    if (otp.codeHash !== hashOtp(code)) {
      await prisma.emailOtp.update({
        where: { id: otp.id },
        data: { attempts: { increment: 1 } },
      });

      return NextResponse.json(
        { message: "Invalid or expired code" },
        { status: 400 },
      );
    }

    await prisma.emailOtp.delete({
      where: { id: otp.id },
    });

    return NextResponse.json({
      message: "Email verified successfully",
      email,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
