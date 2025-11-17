import { Page } from "@playwright/test";
import { error } from "console";

// Generate random email
export function generateRandomEmail(baseEmail: string): string {
  const part = baseEmail.split("@");
  const name = part[0];
  const domain = part[1];
  //const [name, domain] = baseEmail.split('@');
  return `${name}+${Date.now()}@${domain}`;
}
