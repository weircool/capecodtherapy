import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { getPool } from "./db";

export const auth = betterAuth({
  database: getPool(),
  trustedOrigins: ["https://capecodfamilytherapy.com", "https://capecodtherapy.vercel.app"],
  // Accounts are created with scripts/create-user.mjs; nobody can register from the web.
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 8 },
  rateLimit: { enabled: true, storage: "database" },
  plugins: [nextCookies()],
});
