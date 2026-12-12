"use client";

import { use, useEffect, useState } from "react";
import type { ChangeOrder } from "@/types";
import { getChangeOrderByToken, getProject, saveChangeOrder } from "@/lib/store";
import { formatUSD } from "@/lib/pricing";
import { ChangeOrderCard } from "@/components/ChangeOrderCard";

/**
 * Public client confirmation page. In the MVP it reads the change order
 * from localStorage by token — so the link only works in the browser where
 * it was created. After the Amplify Data backend exists, this page must
 * fetch the order from the cloud by token instead.
 */
export default function ConfirmPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const [order, setOrder] = useState<ChangeOrder | null | undefined>(undefined);
  const [projectName, setProjectName] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const found = getChangeOrderByToken(token) ?? null;
    setOrder(found);
    if (found) {
      const p = getProject(found.projectId);
      if (p) setProjectName(p.name);
    }
  }, [token]);

  if (order === undefined) return <p>Loading…</p>;
  if (order === null) {
    return (
      <>
        <h1>Change order not found</h1>
        <p className="muted">
          This confirmation link is invalid, or it was created in a different
          browser. In the demo build, change orders live in the freelancer&apos;s
          browser only — the shared cloud link comes with the Amplify backend.
        </p>
      </>
    );
  }

  const decided = order.status === "approved" || order.status === "declined";

  function decide(status: "approved" | "declined") {
    if (!order) return;
    const updated: ChangeOrder = {
      ...order,
      status,
      decidedAt: new Date().toISOString(),
      clientNote: note.trim() || undefined,
    };
    saveChangeOrder(updated);
    setOrder(updated);
  }

  return (
    <>
      <h1>Change order — {projectName || "your project"}</h1>
      <p className="muted">
        Your freelancer prepared this change order based on your latest
        request. Please review the extra work and confirm below.
      </p>
      <ChangeOrderCard order={order} />
      {decided ? (
        <div className="card">
          <h2>
            {order.status === "approved"
              ? "✅ Approved — thank you!"
              : "❌ Declined"}
          </h2>
          <p>
            {order.status === "approved"
              ? `You approved ${formatUSD(order.suggestedPrice)} of extra work. The new delivery date is ${order.newDeliveryDate}.`
              : "You declined this change order. Your freelancer will be in touch about next steps."}
          </p>
          {order.clientNote && <p className="muted">Your note: “{order.clientNote}”</p>}
        </div>
      ) : (
        <div className="card">
          <h2>Your decision</h2>
          <label>
            Note for your freelancer (optional)
            <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Anything to add?" />
          </label>
          <p>
            <button className="btn" onClick={() => decide("approved")}>
              ✅ Approve {formatUSD(order.suggestedPrice)}
            </button>{" "}
            <button className="btn btn-secondary" onClick={() => decide("declined")}>
              Decline
            </button>
          </p>
          <p className="muted small">
            Approving confirms the extra work, the price and the new delivery
            date. This decision is recorded in the project&apos;s change log.
          </p>
        </div>
      )}
    </>
  );
}
