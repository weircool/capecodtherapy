import { query } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { deleteLead, updateLead } from "../actions";
import { button, card, input, quiet } from "../ui";

type Lead = {
  id: number; received: string; first_name: string; last_name: string; email: string; phone: string;
  message: string; status: string; notes: string; source: string; medium: string; campaign: string; landing_page: string;
  heard_about: string; referral_id: number | null;
};

export default async function Inquiries() {
  await requireUser();
  const [leads, sources, referrals] = await Promise.all([
    query<Lead>(`select *, to_char(created_at at time zone 'America/New_York', 'Mon FMDD, FMHH12:MI am') as received
                 from leads order by (status = 'closed'), created_at desc limit 200`),
    query<{ source: string; campaign: string; total: string; month: string }>(
      `select coalesce(nullif(source, ''), 'Direct or unknown') as source, campaign, count(*) as total,
              count(*) filter (where created_at > now() - interval '30 days') as month
       from leads group by 1, 2 order by count(*) desc limit 20`,
    ),
    query<{ id: number; name: string }>("select id, name from referrals order by name"),
  ]);

  return (
    <>
      <h1 className="mb-5 text-3xl">Inquiries</h1>
      {leads.length === 0 && <p>No inquiries yet. Messages from the contact form appear here.</p>}
      <ul className="grid gap-4">
        {leads.map((lead) => (
          <li key={lead.id} className={card}>
            <p className="font-serif text-xl font-bold">
              {lead.first_name} {lead.last_name}
              {lead.status === "new" && <span className="ml-3 rounded-full bg-coral px-3 py-1 font-sans text-sm text-white">New</span>}
            </p>
            <p>{lead.received}</p>
            <p>
              {lead.phone && <a className="mr-4 underline" href={`tel:${lead.phone}`}>{lead.phone}</a>}
              {lead.email && <a className="underline" href={`mailto:${lead.email}`}>{lead.email}</a>}
            </p>
            <p className="mt-3 whitespace-pre-wrap">{lead.message}</p>
            <p className="mt-2 text-sm">
              From: {lead.source || "direct or unknown"}
              {lead.medium && ` / ${lead.medium}`}
              {lead.campaign && ` / ${lead.campaign}`}
              {lead.landing_page && `. First page: ${lead.landing_page}`}
            </p>
            {lead.heard_about && <p className="text-sm">Heard about us: {lead.heard_about}</p>}
            <form action={updateLead.bind(null, lead.id)} className="mt-4 grid gap-3 md:grid-cols-[10rem_1fr_auto] md:items-end">
              <label>
                Status
                <select className={input} name="status" defaultValue={lead.status}>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
              </label>
              <label>
                Notes (no health details)
                <input className={input} name="notes" defaultValue={lead.notes} />
              </label>
              <label className="md:col-start-2">
                Referred by
                <select className={input} name="referral_id" defaultValue={lead.referral_id ?? ""}>
                  <option value="">Nobody on the list</option>
                  {referrals.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </label>
              <button className={button}>Save</button>
            </form>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm underline">Delete</summary>
              <form action={deleteLead.bind(null, lead.id)} className="mt-2 flex flex-wrap items-center gap-3">
                <label><input type="checkbox" name="confirm" required /> Permanently delete this inquiry</label>
                <button className={quiet}>Delete</button>
              </form>
            </details>
          </li>
        ))}
      </ul>

      {sources.length > 0 && (
        <section className={`${card} mt-8`}>
          <h2 className="text-2xl!">Where inquiries come from</h2>
          <table className="mt-3 w-full text-left">
            <thead>
              <tr><th className="py-1">Source</th><th>Campaign</th><th>Last 30 days</th><th>All</th></tr>
            </thead>
            <tbody>
              {sources.map((row) => (
                <tr key={`${row.source}|${row.campaign}`} className="border-t border-tide">
                  <td className="py-2">{row.source}</td><td>{row.campaign}</td><td>{row.month}</td><td>{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm">
            To track a campaign, share links like <code>/couples-therapy?utm_source=newsletter&amp;utm_campaign=spring</code>
          </p>
        </section>
      )}
    </>
  );
}
