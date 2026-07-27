"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { orders } from "@/lib/data/orders";
import { formatPrice } from "@/lib/utils";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const TABS = ["Orders", "Profile", "Addresses"] as const;
type Tab = (typeof TABS)[number];

const STATUS_TONE: Record<string, "signal" | "accent2" | "line"> = {
  Processing: "line",
  Shipped: "signal",
  Delivered: "accent2",
};

export default function AccountPage() {
  const [tab, setTab] = useState<Tab>("Orders");

  return (
    <div className="container-page py-10 md:py-14">
      <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Account</span>
      <h1 className="font-display text-4xl md:text-5xl tracking-tight mt-1 mb-10">Hi, Jordan</h1>

      <div className="grid md:grid-cols-[200px_1fr] gap-10">
        <nav className="flex md:flex-col gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={clsx(
                "text-left px-4 py-2.5 text-sm whitespace-nowrap md:whitespace-normal transition-colors",
                tab === t ? "bg-ink text-bg" : "text-ink-soft hover:bg-surface"
              )}
            >
              {t}
            </button>
          ))}
          <Link href="/" className="text-left px-4 py-2.5 text-sm text-ink-soft hover:bg-surface">
            Sign out
          </Link>
        </nav>

        <div>
          {tab === "Orders" && (
            <ul className="flex flex-col gap-6">
              {orders.map((order) => (
                <li key={order.id} className="border border-line">
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-surface">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm">{order.id}</span>
                      <span className="text-xs text-ink-faint">{order.date}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge tone={STATUS_TONE[order.status]}>{order.status}</Badge>
                      <span className="font-mono text-sm">{formatPrice(order.total)}</span>
                    </div>
                  </div>
                  <ul className="divide-y divide-line">
                    {order.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-4 px-5 py-4">
                        <div className="relative h-14 w-12 flex-shrink-0 bg-surface overflow-hidden">
                          <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                        </div>
                        <div className="flex-1 flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-ink-faint font-mono">Qty {item.quantity}</p>
                          </div>
                          <span className="font-mono text-sm">{formatPrice(item.price)}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}

          {tab === "Profile" && (
            <form className="max-w-md flex flex-col gap-5">
              <Input label="Full name" defaultValue="Jordan Lee" />
              <Input label="Email" type="email" defaultValue="jordan.lee@example.com" />
              <Input label="Phone" defaultValue="+1 555 010 1234" />
              <Button type="submit" className="w-fit">Save changes</Button>
            </form>
          )}

          {tab === "Addresses" && (
            <div className="max-w-md flex flex-col gap-6">
              <div className="border border-line p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-sm">Home</p>
                  <Badge tone="line">Default</Badge>
                </div>
                <p className="text-sm text-ink-soft">
                  123 Market Street<br />San Francisco, CA 94103<br />United States
                </p>
              </div>
              <Button variant="outline" className="w-fit">Add new address</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
