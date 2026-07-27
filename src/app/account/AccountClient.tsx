"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { formatPrice } from "@/lib/utils";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { signOut } from "./actions";

export type AccountOrder = {
  id: string;
  date: string;
  status: string;
  total: number;
  items: { name: string; quantity: number; price: number; image: string }[];
};

const TABS = ["Orders", "Profile", "Addresses"] as const;
type Tab = (typeof TABS)[number];

const STATUS_TONE: Record<string, "signal" | "accent2" | "line"> = {
  pending: "line",
  paid: "signal",
  fulfilled: "accent2",
  cancelled: "line",
  refunded: "line",
};

function OrderNumber({ id }: { id: string }) {
  return <span className="font-mono text-sm">NC-{id.slice(0, 8).toUpperCase()}</span>;
}

export default function AccountClient({
  orders,
  fullName,
  email,
}: {
  orders: AccountOrder[];
  fullName: string;
  email: string;
}) {
  const [tab, setTab] = useState<Tab>("Orders");
  const greetingName = fullName?.trim() ? fullName.split(" ")[0] : "there";

  return (
    <div className="container-page py-10 md:py-14">
      <span className="font-mono text-xs uppercase tracking-widest2 text-signal">Account</span>
      <h1 className="font-display text-4xl md:text-5xl tracking-tight mt-1 mb-10">Hi, {greetingName}</h1>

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
          <form action={signOut}>
            <button
              type="submit"
              className="w-full text-left px-4 py-2.5 text-sm text-ink-soft hover:bg-surface"
            >
              Sign out
            </button>
          </form>
        </nav>

        <div>
          {tab === "Orders" && (
            <>
              {orders.length === 0 ? (
                <div className="border border-line px-6 py-16 text-center">
                  <p className="font-display text-xl mb-2">No orders yet</p>
                  <p className="text-sm text-ink-soft">
                    When you place an order it will show up here.
                  </p>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {orders.map((order) => (
                    <li key={order.id} className="border border-line">
                      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-surface">
                        <div className="flex items-center gap-4">
                          <OrderNumber id={order.id} />
                          <span className="text-xs text-ink-faint">
                            {new Date(order.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge tone={STATUS_TONE[order.status] ?? "line"}>
                            <span className="capitalize">{order.status}</span>
                          </Badge>
                          <span className="font-mono text-sm">{formatPrice(order.total)}</span>
                        </div>
                      </div>
                      <ul className="divide-y divide-line">
                        {order.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-4 px-5 py-4">
                            <div className="relative h-14 w-12 flex-shrink-0 bg-surface overflow-hidden">
                              {item.image && (
                                <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                              )}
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
            </>
          )}

          {tab === "Profile" && (
            <form className="max-w-md flex flex-col gap-5">
              <Input label="Full name" defaultValue={fullName} />
              <Input label="Email" type="email" defaultValue={email} readOnly />
              <Button type="button" className="w-fit">Save changes</Button>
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
