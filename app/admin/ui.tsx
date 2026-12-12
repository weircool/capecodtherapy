export const input = "mt-1 w-full rounded-lg border border-ink/60 bg-white px-3 py-2 text-ink";
export const button = "cursor-pointer rounded-full bg-coral px-6 py-2.5 font-semibold text-white hover:bg-coral-deep disabled:opacity-60";
export const quiet = "cursor-pointer rounded-full border border-ink/50 px-5 py-2 font-semibold hover:bg-tide/30";
export const card = "rounded-2xl bg-white p-4 md:p-6";

export function Saved({ show, error }: { show?: string; error?: string }) {
  if (error) return <p role="alert" className="mb-4 rounded-lg bg-white p-3 font-semibold text-coral-deep">{error}</p>;
  return show ? <p role="status" className="mb-4 rounded-lg bg-tide/40 p-3 font-semibold">Saved.</p> : null;
}
