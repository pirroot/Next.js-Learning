import { requireRole } from "@/lib/auth/permissions";

export default async function Dashboard() {
  const user = await requireRole(["ADMIN"]);

  return <h1>Welcome Admin: {user.name}</h1>;
}
