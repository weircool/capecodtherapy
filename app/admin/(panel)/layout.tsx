import Link from "next/link";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import SignOut from "./SignOut";

const nav = [
  ["/admin", "Inquiries"],
  ["/admin/referrals", "Referrals"],
  ["/admin/posts", "Articles"],
  ["/admin/content", "Page text"],
  ["/admin/photos", "Photos"],
  ["/admin/decorate", "Decorate"],
  ["/admin/seo", "SEO"],
  ["/admin/account", "Account"],
];

async function Panel({ children }: { children: React.ReactNode }) {
  await requireUser();
  return (
    <>
      <header className="bg-dune text-foam">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-3">
          <nav aria-label="Admin" className="grid w-full grid-cols-3 gap-x-5 md:flex md:w-auto md:flex-1">
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className="py-2 font-semibold underline-offset-8 hover:underline">
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="underline underline-offset-4">View site</Link>
          <SignOut />
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
    </>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-8">Loading…</p>}>
      <Panel>{children}</Panel>
    </Suspense>
  );
}
