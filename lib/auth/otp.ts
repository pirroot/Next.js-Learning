import { createHash, randomInt } from "node:crypto";

export function generateOtp() {
  return randomInt(100000, 1000000).toString();
}

export function hashOtp(code: string) {
  return createHash("sha256").update(code).digest("hex");
}
