import "next-auth";

declare module "next-auth" {
  interface User {
    role: "USER" | "EDITOR" | "ADMIN";
  }

  interface Session {
    user: {
      id: string;
      role: "USER" | "EDITOR" | "ADMIN";
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "USER" | "EDITOR" | "ADMIN";
  }
}
