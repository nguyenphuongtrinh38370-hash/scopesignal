import type { ChangeOrder, ClassifiedItem } from "@/types";
import { CLASSIFICATION_LABELS } from "@/types";
import { formatUSD } from "@/lib/pricing";

const BADGE: Record<ClassifiedItem["classification"], string> = {
  "in-scope": "badge-green",
  "out-of-scope": "badge-red",
  "new-feature": "badge-amber",
  "check-contract": "badge-grey",
};

export function ClassificationTable({ items }: { items: ClassifiedItem[] }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Client request</th>
          <th>Classification</th>
          <th>Why</th>
          <th>Extra hours</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.text}</td>
            <td>
              <span className={`badge ${BADGE[item.classification]}`}>
                {CLASSIFICATION_LABELS[item.classification]}
              </span>
              {item.needsReview && <div className="muted small">Needs review</div>}
            </td>
            <td>{item.reason}</td>
            <td>{item.estimatedHours > 0 ? `${item.estimatedHours}h` : "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ChangeOrderCard({ order }: { order: ChangeOrder }) {
  const billable = order.items.filter(
    (i) => i.classification === "out-of-scope" || i.classification === "new-feature",
  );
  const flagged = order.items.filter((i) => i.needsReview);
  return (
    <div className="card">
      <h2>Change order {order.id.slice(0, 14)}…</h2>
      <p className="muted">Status: <strong>{order.status}</strong></p>
      <h3>Out-of-scope work</h3>
      {billable.length === 0 ? (
        <p>Nothing billable in this request.</p>
      ) : (
        <ul>
          {billable.map((i) => (
            <li key={i.id}>
              {i.text} — {i.estimatedHours}h
            </li>
          ))}
        </ul>
      )}
      {flagged.length > 0 && (
        <>
          <h3>Needs a contract check (not priced yet)</h3>
          <ul>
            {flagged.map((i) => (
              <li key={i.id}>{i.text} — {i.reason}</li>
            ))}
          </ul>
        </>
      )}
      <p><strong>Extra hours:</strong> {order.extraHours}h</p>
      <p><strong>Suggested price:</strong> {formatUSD(order.suggestedPrice)}</p>
      <p><strong>Original delivery:</strong> {order.originalDeliveryDate}</p>
      <p><strong>New delivery date:</strong> {order.newDeliveryDate}</p>
    </div>
  );
}
