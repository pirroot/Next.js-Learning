import { logoutAction } from "@/app/[lang]/actions/auth";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button type="submit">Logout</button>
    </form>
  );
}
