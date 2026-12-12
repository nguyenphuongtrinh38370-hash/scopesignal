import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScopeSignal — scope protection for freelancers",
  description:
    "When a client asks for something new, ScopeSignal compares it to the original contract, flags out-of-scope work, and generates a change order the client can approve online.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <a href="/" className="brand">📡 ScopeSignal</a>
          <nav>
            <a href="/">Dashboard</a>
            <a href="/projects">New project</a>
            <a href="/change-orders">Change orders</a>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">
          ScopeSignal — AWS Amplify “Amplify Your Ideas”, #workplace-efficiency.
          MVP demo build: classification is rule-based (local placeholder);
          Bedrock is not connected yet.
        </footer>
      </body>
    </html>
  );
}
