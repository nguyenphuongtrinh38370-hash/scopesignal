"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Project } from "@/types";
import { newId, saveProject } from "@/lib/store";
import { DEFAULT_HOURLY_RATE_USD } from "@/lib/pricing";
import { DEMO_CLIENT_MESSAGE, DEMO_PROJECT } from "@/lib/demo-data";

export default function NewProjectPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [clientName, setClientName] = useState("");
  const [scopeText, setScopeText] = useState("");
  const [revisionsIncluded, setRevisionsIncluded] = useState(1);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [hourlyRate, setHourlyRate] = useState(DEFAULT_HOURLY_RATE_USD);

  function fillDemo() {
    setName(DEMO_PROJECT.name);
    setClientName(DEMO_PROJECT.clientName);
    setScopeText(DEMO_PROJECT.scopeText);
    setRevisionsIncluded(DEMO_PROJECT.revisionsIncluded);
    setDeliveryDate(DEMO_PROJECT.deliveryDate);
    setHourlyRate(DEMO_PROJECT.hourlyRate);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const project: Project = {
      id: newId("proj"),
      name: name.trim(),
      clientName: clientName.trim(),
      scopeText: scopeText.trim(),
      revisionsIncluded,
      deliveryDate,
      hourlyRate,
      createdAt: new Date().toISOString(),
    };
    saveProject(project);
    router.push(`/projects/${project.id}`);
  }

  return (
    <>
      <h1>New project — record the original scope</h1>
      <p className="muted">
        Write down exactly what was agreed before the work starts. ScopeSignal
        will compare every later client request against this.
      </p>
      <p>
        <button className="btn btn-secondary" type="button" onClick={fillDemo}>
          Fill in the demo scope (5-page website)
        </button>
      </p>
      <form onSubmit={submit} className="card">
        <label>
          Project name
          <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. 5-page website for Bright Bakery" />
        </label>
        <label>
          Client name
          <input value={clientName} onChange={(e) => setClientName(e.target.value)} required placeholder="e.g. Bright Bakery" />
        </label>
        <label>
          Original scope — one item per line
          <textarea
            rows={7}
            value={scopeText}
            onChange={(e) => setScopeText(e.target.value)}
            required
            placeholder={"5-page website: Home, About, Services, Portfolio, Contact\n1 design revision included\nMobile-responsive layout"}
          />
        </label>
        <label>
          Design revisions included in the contract
          <input
            type="number"
            min={0}
            max={20}
            value={revisionsIncluded}
            onChange={(e) => setRevisionsIncluded(Number(e.target.value))}
          />
        </label>
        <label>
          Agreed delivery date
          <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} required />
        </label>
        <label>
          Hourly rate (USD)
          <input
            type="number"
            min={1}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
          />
        </label>
        <button className="btn" type="submit">Save project →</button>
      </form>
      <p className="muted small">
        Demo client message (for the next step):<br />
        <em>{DEMO_CLIENT_MESSAGE.split("\n").join(" / ")}</em>
      </p>
    </>
  );
}
