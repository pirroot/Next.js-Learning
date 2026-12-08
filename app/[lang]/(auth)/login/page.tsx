import { loginAction } from "@/app/[lang]/actions/auth";

export default function LoginPage() {
  return (
    <form action={loginAction}>
      <input name="email" type="email" placeholder="Email" required />

      <input name="password" type="password" placeholder="Password" required />

      <button type="submit">Login</button>
    </form>
  );
}
