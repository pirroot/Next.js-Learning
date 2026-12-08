"use client";

import { useSession } from "next-auth/react";

export function UserInfo() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;

  if (!session) return <p>Not authenticated</p>;

  return (
    <div>
      <p>{session.user?.name}</p>
      <p>{session.user?.email}</p>
    </div>
  );
}
