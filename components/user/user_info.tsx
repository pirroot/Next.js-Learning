import { auth } from "@/auth";

export default await function user_info() {
  return auth();
};
