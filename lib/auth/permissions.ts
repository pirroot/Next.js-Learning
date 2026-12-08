import { auth } from "@/auth";
import { redirect } from "next/navigation";

type Role = "USER" | "EDITOR" | "ADMIN";

export async function requireRole(allowedRoles: Role[]) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (!allowedRoles.includes(session.user.role)) {
    redirect("/forbidden");
  }

  return session.user;
}
