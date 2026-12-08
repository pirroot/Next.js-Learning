"use server";

import { signIn, signOut } from "@/auth";

export async function loginAction(formData: FormData) {
  await signIn("credentials", {
    email: formData.get("email"),
    password: formData.get("password"),
    redirectTo: "/dashboard",
  });
}

export async function logoutAction() {
  await signOut({
    redirectTo: "/login",
  });
}

// callbacks: {
//   async jwt({ token, user }) {
//     if (user) {
//       token.id = user.id;
//       token.role = user.role;
//     }

//     return token;
//   },

//   async session({ session, token }) {
//     if (session.user) {
//       session.user.id = token.id as string;
//       session.user.role = token.role as "USER" | "EDITOR" | "ADMIN";
//     }

//     return session;
//   },
// },
