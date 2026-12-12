"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ChangeOrder, Project } from "@/types";
import { listChangeOrders, listProjects, saveProject } from "@/lib/store";
import { DEMO_PROJECT } from "@/lib/demo-data";
import { formatUSD } from "@/lib/pricing";

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [orders, setOrders] = useState<ChangeOrder[]>([]);

  useEffect(() => {
    setProjects(listProjects());
    setOrders(listChangeOrders());
  }, []);

  const approved = orders.filter((o) => o.status === "approved");
  const recovered = approved.reduce((s, o) => s + o.suggestedPrice, 0);

  function loadDemo() {
    saveProject(DEMO_PROJECT);
    setProjects(listProjects());
  }

  return (
    <>
      <section className="hero">
        <h1>Extra work, paid for.</h1>
        <p>
          ScopeSignal compares a client&apos;s new request against the original
          contract, flags what falls outside the agreed scope, and turns it
          into a change order the client can approve online — in one click.
        </p>
        <Link className="btn" href="/projects">+ New project</Link>{" "}
        {projects.length === 0 && (
          <button className="btn btn-secondary" onClick={loadDemo}>
            Load the demo project (5-page website)
          </button>
        )}
      </section>

      <div className="stat-row">
        <div className="stat"><b>{projects.length}</b>Projects</div>
        <div className="stat"><b>{orders.length}</b>Change orders</div>
        <div className="stat"><b>{formatUSD(recovered)}</b>Recovered via approved orders</div>
      </div>

      <div className="notice">
        <strong>Demo build.</strong> Classification here is rule-based and runs
        locally in your browser. Bedrock AI, Amplify Auth and the cloud
        database are not connected yet — see <code>STATUS.md</code>.
      </div>

      <h2>Your projects</h2>
      {projects.length === 0 ? (
        <p className="muted">
          No projects yet. Create one, or load the demo project above — it uses
          the exact scenario from the demo video: a 5-page website, then the
          client asks for 3 more pages, a membership system, and a 4th redesign.
        </p>
      ) : (
        projects.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p className="muted">
              Client: {p.clientName} · Rate: ${p.hourlyRate}/h · Delivery: {p.deliveryDate}
            </p>
            <Link className="btn" href={`/projects/${p.id}`}>Open project →</Link>
          </div>
        ))
      )}

      {orders.length > 0 && (
        <>
          <h2>Recent change orders</h2>
          {orders.slice(-5).reverse().map((o) => (
            <div className="card" key={o.id}>
              <p>
                <strong>{formatUSD(o.suggestedPrice)}</strong> · {o.extraHours}h extra ·{" "}
                new delivery {o.newDeliveryDate} · status: {o.status}
              </p>
              <Link href={`/change-orders`}>View all →</Link>
            </div>
          ))}
        </>
      )}
    </>
  );
}
