"use client";

import Link from "next/link";
import { useRef } from "react";

type Item = { href: string; label: string };

export default function MobileMenu({ items, phone, phoneHref }: { items: Item[]; phone: string | null; phoneHref: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = () => panel.current?.hidePopover();
  const icon = "size-7 fill-none stroke-current stroke-2 [stroke-linecap:round]";

  return (
    <div className="md:hidden">
      <button type="button" popoverTarget="menu" aria-label="Open menu" className="grid size-12 place-items-center rounded-full bg-foam/90">
        <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <div ref={panel} id="menu" popover="auto" className="fixed inset-0 m-0 h-dvh w-full max-w-none overflow-y-auto bg-dune text-foam">
        <div className="flex min-h-full flex-col px-6 pb-10 pt-5">
          <button type="button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Close menu" className="grid size-12 place-items-center self-end rounded-full border border-foam/40">
            <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <nav aria-label="Mobile">
            <ul className="mt-4 divide-y divide-foam/20">
              {items.map((item, i) => (
                <li key={i}>
                  <Link href={item.href} onClick={close} className="block py-4 font-serif text-2xl font-bold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {phone && (
            <a href={phoneHref} className="mt-8 rounded-full bg-coral py-4 text-center font-semibold text-white">
              Call {phone}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
