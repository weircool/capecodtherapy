// Adds an admin account. Usage: npm run user:create -- name@example.com "Full Name"
// Asks for the password so it never appears in your shell history.
import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { createInterface } from "node:readline";

const [email, ...words] = process.argv.slice(2);
const name = words.join(" ") || email;
if (!email) fail('Usage: npm run user:create -- name@example.com "Full Name"');

function fail(message) {
  console.error(message);
  process.exit(1);
}

async function askPassword() {
  if (process.env.NEW_USER_PASSWORD) return process.env.NEW_USER_PASSWORD;
  if (!process.stdin.isTTY) fail("Run this in a normal terminal window so it can ask for a password.");
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const answer = new Promise((resolve) => rl.question("Password (8+ characters, typing stays hidden): ", resolve));
  rl._writeToOutput = () => {}; // muted only after the question is on screen
  const password = await answer;
  rl.close();
  process.stdout.write("\n");
  return password;
}

const password = await askPassword();
if (password.length < 8) fail("Password needs 8 or more characters. Nothing was created; run it again.");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const auth = betterAuth({ database: pool, emailAndPassword: { enabled: true, minPasswordLength: 8 } });
await auth.api.signUpEmail({ body: { email, name, password } });
await pool.end();
console.log(`Account created for ${email}.`);
