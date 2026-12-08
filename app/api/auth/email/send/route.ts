import { NextResponse } from "next/server";
import { z } from "zod";

import { generateOtp, hashOtp } from "@/lib/auth/otp";
import { sendOtpEmail } from "@/lib/email";
import prisma from "@/lib/prisma";

const schema = z.object({
  email: z
    .string()
    .email()
    .transform((v) => v.toLowerCase()),
});

export async function POST(request: Request) {
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  if (!["ADMIN", "EDITOR"].includes(session.user.role)) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const result = schema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ message: "Invalid email" }, { status: 400 });
    }

    const { email } = result.data;
    const code = generateOtp();

    await prisma.emailOtp.deleteMany({
      where: { email },
    });

    await prisma.emailOtp.create({
      data: {
        email,
        codeHash: hashOtp(code),
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    await sendOtpEmail(email, code);

    return NextResponse.json({
      message: "Verification code sent",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Unable to send verification code" },
      { status: 500 },
    );
  }
}
