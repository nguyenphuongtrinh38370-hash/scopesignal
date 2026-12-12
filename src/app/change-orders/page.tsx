"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ChangeOrder } from "@/types";
import { listChangeOrders } from "@/lib/store";
import { formatUSD } from "@/lib/pricing";
import { ChangeOrderCard } from "@/components/ChangeOrderCard";

export default function ChangeOrdersPage() {
  const [orders, setOrders] = useState<ChangeOrder[]>([]);

  useEffect(() => {
    setOrders(listChangeOrders().sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }, []);

  return (
    <>
      <h1>Change orders</h1>
      <p className="muted">
        Every change is logged: what was agreed, what changed, what it costs.
      </p>
      {orders.length === 0 ? (
        <p>
          No change orders yet. Open a project, paste a client request and
          generate one. <Link href="/">Back to dashboard</Link>
        </p>
      ) : (
        orders.map((o) => (
          <div key={o.id}>
            <ChangeOrderCard order={o} />
            <p>
              <Link className="btn btn-secondary" href={`/confirm/${o.token}`}>
                Client confirmation page →
              </Link>{" "}
              <span className="muted small">
                {formatUSD(o.suggestedPrice)} · created {o.createdAt.slice(0, 10)}
                {o.decidedAt ? ` · decided ${o.decidedAt.slice(0, 10)}` : ""}
              </span>
            </p>
          </div>
        ))
      )}
    </>
  );
}
