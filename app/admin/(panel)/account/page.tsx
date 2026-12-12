import { requireUser } from "@/lib/session";
import PasswordForm from "./PasswordForm";

export default async function Account() {
  const user = await requireUser();
  return (
    <>
      <h1 className="mb-2 text-3xl">Account</h1>
      <p className="mb-5">Signed in as {user.email}</p>
      <PasswordForm />
    </>
  );
}
