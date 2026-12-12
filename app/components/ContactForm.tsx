"use client";

const EMAIL = "erinaylmer@gmail.com";

const field =
  "mt-1 w-full rounded-xl border border-ink/60 bg-white px-4 py-3 text-ink caret-coral";

export default function ContactForm() {
  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = `${data.get("first")} ${data.get("last")}`;
    const body = `${data.get("message")}\n\n${name}\nPhone: ${data.get("phone")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Website inquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={send} className="grid gap-4 sm:grid-cols-2">
      <label>
        First name
        <input className={field} name="first" autoComplete="given-name" required />
      </label>
      <label>
        Last name
        <input className={field} name="last" autoComplete="family-name" required />
      </label>
      <label className="sm:col-span-2">
        Phone
        <input className={field} name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="sm:col-span-2">
        Message
        <textarea className={field} name="message" rows={5} required />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-coral px-10 py-4 font-semibold text-white transition-colors hover:bg-coral-deep"
        >
          Submit
        </button>
        <p className="mt-3 text-base">
          Submit opens your email app with this message ready to send.
        </p>
      </div>
    </form>
  );
}
