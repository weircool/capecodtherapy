"use server";

import { query } from "@/lib/db";
import { heardAbout } from "@/lib/referrals";

export type LeadState = { ok: boolean; message: string } | null;

export async function submitLead(_: LeadState, form: FormData): Promise<LeadState> {
  const field = (name: string, max: number) => String(form.get(name) ?? "").trim().slice(0, max);
  const thanks = { ok: true, message: "Thank you. Your message was sent." };

  // Hidden field that people never see; only bots fill it in.
  if (field("website", 100)) return thanks;

  const first = field("first", 80);
  const last = field("last", 80);
  const email = field("email", 200);
  const phone = field("phone", 40);
  const message = field("message", 2000);
  const heard = heardAbout.includes(field("heard_about", 100)) ? field("heard_about", 100) : "";
  if (!first || !last || !message) return { ok: false, message: "Add your name and a short message." };
  if (!phone && !email) return { ok: false, message: "Add a phone number or an email so we can reply." };

  try {
    const [{ count }] = await query<{ count: string }>(
      "select count(*) from leads where created_at > now() - interval '10 minutes'",
    );
    if (Number(count) >= 20) return { ok: false, message: "We could not take your message just now. Please call instead." };

    await query(
      `insert into leads (first_name, last_name, email, phone, message, source, medium, campaign, landing_page, heard_about)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [first, last, email, phone, message, field("source", 200), field("medium", 100), field("campaign", 100), field("landing_page", 200), heard],
    );
  } catch (error) {
    console.error("lead insert failed", error);
    return { ok: false, message: "Something went wrong. Please try again in a few minutes." };
  }
  return thanks;
}
