import { query } from "@/lib/db";
import { referralKinds, referralStatuses } from "@/lib/referrals";
import { requireUser } from "@/lib/session";
import { deleteReferral, saveReferral } from "../../actions";
import { button, card, input, quiet, Saved } from "../../ui";

type Referral = {
  id: number; name: string; kind: keyof typeof referralKinds; town: string; contact_name: string; phone: string;
  email: string; website: string; status: keyof typeof referralStatuses; last_contact: string | null;
  next_follow_up: string | null; notes: string; due: boolean; inquiries: string;
};

function Fields({ referral }: { referral?: Referral }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <label>Organization or person<input className={input} name="name" defaultValue={referral?.name} required /></label>
      <label>
        Type
        <select className={input} name="kind" defaultValue={referral?.kind ?? "other"}>
          {Object.entries(referralKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label>Town<input className={input} name="town" defaultValue={referral?.town} /></label>
      <label>Contact name<input className={input} name="contact_name" defaultValue={referral?.contact_name} /></label>
      <label>Phone<input className={input} name="phone" type="tel" defaultValue={referral?.phone} /></label>
      <label>Email<input className={input} name="email" type="email" defaultValue={referral?.email} /></label>
      <label className="md:col-span-2">Website<input className={input} name="website" defaultValue={referral?.website} /></label>
      <label>
        Status
        <select className={input} name="status" defaultValue={referral?.status ?? "to_contact"}>
          {Object.entries(referralStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label>Last contact<input className={input} name="last_contact" type="date" defaultValue={referral?.last_contact ?? ""} /></label>
      <label>Follow up on<input className={input} name="next_follow_up" type="date" defaultValue={referral?.next_follow_up ?? ""} /></label>
      <label className="md:col-span-2">Notes (never about a client)<textarea className={input} name="notes" rows={3} defaultValue={referral?.notes} /></label>
    </div>
  );
}

export default async function Referrals({ searchParams }: PageProps<"/admin/referrals">) {
  await requireUser();
  const referrals = await query<Referral>(
    `select r.*, to_char(r.last_contact, 'YYYY-MM-DD') as last_contact, to_char(r.next_follow_up, 'YYYY-MM-DD') as next_follow_up,
            coalesce(r.next_follow_up <= (now() at time zone 'America/New_York')::date, false) as due,
            (select count(*) from leads where referral_id = r.id) as inquiries
     from referrals r
     order by due desc, (r.status = 'not_now'), r.kind, r.name`,
  );

  return (
    <>
      <h1 className="mb-2 text-3xl">Referrals</h1>
      <p className="mb-5">Professionals and organizations who may send families your way.</p>
      <Saved show={(await searchParams).saved as string} />
      <details className={`${card} mb-4`}>
        <summary className="cursor-pointer font-semibold">Add a contact</summary>
        <form action={saveReferral.bind(null, null)} className="mt-4 grid gap-3">
          <Fields />
          <div><button className={button}>Add</button></div>
        </form>
      </details>
      <ul className="grid gap-3">
        {referrals.map((r) => (
          <li key={r.id} className={card}>
            <p className="font-serif text-xl font-bold">
              {r.name}
              {r.due && <span className="ml-3 rounded-full bg-coral px-3 py-1 font-sans text-sm text-white">Follow up</span>}
            </p>
            <p>{[referralKinds[r.kind], r.town, referralStatuses[r.status]].filter(Boolean).join(" · ")}</p>
            <p>
              {r.phone && <a className="mr-4 underline" href={`tel:${r.phone}`}>{r.phone}</a>}
              {r.email && <a className="mr-4 underline" href={`mailto:${r.email}`}>{r.email}</a>}
              {r.website && <a className="underline" href={r.website} target="_blank" rel="noreferrer">Website</a>}
            </p>
            {Number(r.inquiries) > 0 && <p className="font-semibold">Inquiries from them: {r.inquiries}</p>}
            {r.notes && <p className="mt-2 whitespace-pre-wrap text-sm">{r.notes}</p>}
            <details className="mt-3">
              <summary className="cursor-pointer underline">Edit</summary>
              <form action={saveReferral.bind(null, r.id)} className="mt-3 grid gap-3">
                <Fields referral={r} />
                <div><button className={button}>Save</button></div>
              </form>
              <form action={deleteReferral.bind(null, r.id)} className="mt-4 flex flex-wrap items-center gap-3">
                <label><input type="checkbox" name="confirm" required /> Permanently delete this contact</label>
                <button className={quiet}>Delete</button>
              </form>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}
