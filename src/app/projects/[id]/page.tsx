"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import type { ChangeOrder, ClassifiedItem, Project } from "@/types";
import { billableHours, classifyItems } from "@/lib/classify";
import { calculateQuote, formatUSD, shiftDeliveryDate } from "@/lib/pricing";
import { getProject, newId, newToken, saveChangeOrder } from "@/lib/store";
import { DEMO_CLIENT_MESSAGE } from "@/lib/demo-data";
import { ChangeOrderCard, ClassificationTable } from "@/components/ChangeOrderCard";

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [project, setProject] = useState<Project | undefined>(undefined);
  const [message, setMessage] = useState("");
  const [items, setItems] = useState<ClassifiedItem[] | null>(null);
  const [order, setOrder] = useState<ChangeOrder | null>(null);

  useEffect(() => {
    setProject(getProject(id));
  }, [id]);

  if (project === undefined) return <p>Loading…</p>;
  if (!project) return <p>Project not found. <Link href="/">Back to dashboard</Link></p>;

  function analyze() {
    if (!project) return;
    const classified = classifyItems(message, project);
    setItems(classified);
    const hours = billableHours(classified);
    const quote = calculateQuote(hours, project.hourlyRate);
    setOrder({
      id: newId("co"),
      projectId: project.id,
      token: newToken(),
      clientMessage: message,
      items: classified,
      extraHours: quote.extraHours,
      suggestedPrice: quote.suggestedPrice,
      currency: "USD",
      originalDeliveryDate: project.deliveryDate,
      newDeliveryDate: shiftDeliveryDate(project.deliveryDate, hours),
      status: "draft",
      createdAt: new Date().toISOString(),
    });
  }

  function saveAsSent() {
    if (!order) return;
    const sent = { ...order, status: "sent" as const };
    saveChangeOrder(sent);
    setOrder(sent);
  }

  return (
    <>
      <h1>{project.name}</h1>
      <p className="muted">
        Client: {project.clientName} · Rate: ${project.hourlyRate}/h ·
        Delivery: {project.deliveryDate} · Revisions included: {project.revisionsIncluded}
      </p>

      <div className="card">
        <h2>Original scope</h2>
        <ul>
          {project.scopeText.split("\n").filter(Boolean).map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>New client request</h2>
        <p className="muted">Paste the client&apos;s message or chat log. One request per line works best.</p>
        <textarea
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste the client's new request here…"
        />
        <p>
          <button className="btn" onClick={analyze} disabled={message.trim().length < 4}>
            Analyze against the contract
          </button>{" "}
          <button className="btn btn-secondary" type="button" onClick={() => setMessage(DEMO_CLIENT_MESSAGE)}>
            Use the demo message
          </button>
        </p>
        <p className="muted small">
          Rule-based classification (local placeholder). The production version
          will use Amazon Bedrock — not connected yet.
        </p>
      </div>

      {items && order && (
        <>
          <h2>Classification result</h2>
          <ClassificationTable items={items} />
          <ChangeOrderCard order={order} />
          <p>
            <button className="btn" onClick={saveAsSent} disabled={order.status !== "draft"}>
              {order.status === "draft" ? "Save & share with client →" : "Saved — shared with client"}
            </button>{" "}
            {order.status !== "draft" && (
              <Link className="btn btn-secondary" href={`/confirm/${order.token}`}>
                Open the client confirmation page
              </Link>
            )}
          </p>
          {order.status !== "draft" && (
            <p className="muted small">
              Share link (demo — works in this browser only until the cloud
              backend exists): <code>/confirm/{order.token}</code>
            </p>
          )}
        </>
      )}
    </>
  );
}
