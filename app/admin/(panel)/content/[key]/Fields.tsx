import type { Shape } from "../../../fields";
import { card, input } from "../../../ui";

const label = (key: string) =>
  ({ reach: "Bottom section, above the contact button", q: "Question", a: "Answer", headline1: "Headline, first line", headline2: "Headline, second line", sub: "Line under headline", contactLabel: "Contact button text", contactLink: "Contact button link (/#contact is the form; or /couples-therapy, or https://…)", submitLabel: "Form send button text", menu: "Top menu on computers", phoneMenu: "Menu on phones", label: "Name in menu", href: "Link (/blog, /#about, /couples-therapy, or https://…)" })[key] ??
  key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

export default function Fields({ shape, value, path, name }: { shape: Shape; value: Shape; path: string; name: string }) {
  if (typeof shape === "string") {
    const text = String(value ?? "");
    return (
      <label className="block">
        {label(name)}
        {text.length > 70 ? (
          <textarea className={input} name={path} defaultValue={text} rows={Math.ceil(text.length / 70) + 1} />
        ) : (
          <input className={input} name={path} defaultValue={text} />
        )}
      </label>
    );
  }
  if (Array.isArray(shape)) {
    const items = (value ?? []) as Shape[];
    if (typeof shape[0] === "string") {
      return (
        <label className="block">
          {label(name)} (one per line)
          <textarea className={input} name={path} defaultValue={items.join("\n")} rows={items.length + 2} />
        </label>
      );
    }
    const blank = Object.fromEntries(Object.keys(shape[0] as object).map((k) => [k, ""]));
    return (
      <fieldset className="grid gap-3">
        <legend className="font-serif text-lg font-bold">{label(name)}</legend>
        <input type="hidden" name={`${path}.count`} value={items.length + 1} />
        {[...items, blank].map((item, i) => (
          <div key={i} className="grid gap-2 border-t border-tide pt-3">
            {i === items.length && <p className="font-semibold">Add another (leave empty to skip)</p>}
            <Fields shape={shape[0]} value={item} path={`${path}.${i}`} name="" />
          </div>
        ))}
        <p className="text-sm">To remove one, clear all of its boxes.</p>
      </fieldset>
    );
  }
  const entries = Object.entries(shape).filter(([key]) => key !== "photo");
  const inner = entries.map(([key, child]) => (
    <Fields key={key} shape={child} value={(value as { [k: string]: Shape })?.[key] ?? child} path={path ? `${path}.${key}` : key} name={key} />
  ));
  return name ? (
    <fieldset className={`${card} grid gap-3`}>
      <legend className="float-left w-full font-serif text-xl font-bold">{label(name)}</legend>
      {inner}
    </fieldset>
  ) : (
    <>{inner}</>
  );
}
