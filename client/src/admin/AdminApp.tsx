
import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

import {
  getEnquiries,
  getOverview,
  login,
  updateStatus
} from "./adminApi";

import type { Enquiry, AdminOverview } from "./adminApi";
import "./admin.css";

type Section = "overview" | "quotations" | "contacts";
type EnquirySection = "quotations" | "contacts";

const quotationStatuses = ["new", "contacted", "in-progress", "completed", "cancelled"];
const contactStatuses = ["new", "read", "replied", "closed"];

function isEnquirySection(section: Section): section is EnquirySection {
  return section === "quotations" || section === "contacts";
}

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const token = await login(email, password);
      sessionStorage.setItem("loqo_admin_token", token);
      onLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to log in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-login-shell">
      <form className="admin-login-card" onSubmit={submit}>
        <div className="admin-brand">
          <span>LOQO</span>
          <small>ADMINISTRATION</small>
        </div>

        <p className="admin-eyebrow">PRIVATE WORKSPACE</p>
        <h1>Welcome back.</h1>
        <p className="admin-muted">Sign in to manage your customer enquiries.</p>

        <label>Email address</label>
        <input
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="admin@example.com"
        />

        <label>Password</label>
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Your admin password"
        />

        {error && <div className="admin-alert">{error}</div>}

        <button className="admin-primary" disabled={busy}>
          {busy ? "Signing in..." : "Sign in"}
        </button>

        <p className="admin-login-foot">Authorised LOQO administrators only.</p>
      </form>
    </main>
  );
}

export default function AdminApp() {
  const [authenticated, setAuthenticated] = useState(
    Boolean(sessionStorage.getItem("loqo_admin_token"))
  );

  const [section, setSection] = useState<Section>("overview");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [items, setItems] = useState<Enquiry[]>([]);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const isLoginPath =
    window.location.pathname.replace(/\/+$/, "") === "/admin/login";

  const refreshOverview = useCallback(async () => {
    try {
      const data = await getOverview();
      setOverview(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load overview.");
    }
  }, []);

  const refreshItems = useCallback(async () => {
    if (!isEnquirySection(section)) return;

    const currentSection: EnquirySection = section;
    setLoading(true);
    setError("");

    try {
      const data = await getEnquiries(currentSection, search, status);
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  }, [section, search, status]);

  useEffect(() => {
    if (!authenticated || isLoginPath) return;

    let cancelled = false;

    async function loadOverview() {
      try {
        const data = await getOverview();

        if (!cancelled) {
          setOverview(data);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load overview.");
        }
      }
    }

    void loadOverview();

    return () => {
      cancelled = true;
    };
  }, [authenticated, isLoginPath]);

  useEffect(() => {
    if (!authenticated || isLoginPath || !isEnquirySection(section)) {
      return;
    }

    const currentSection: EnquirySection = section;
    let cancelled = false;

    async function loadItems() {
      setLoading(true);

      try {
        const data = await getEnquiries(currentSection, search, status);

        if (!cancelled) {
          setItems(data);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load enquiries.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadItems();

    return () => {
      cancelled = true;
    };
  }, [authenticated, section, isLoginPath, search, status]);

  const title = useMemo(
    () => ({
      overview: "Overview",
      quotations: "Quotation requests",
      contacts: "Contact messages"
    })[section],
    [section]
  );

  function logout() {
    sessionStorage.removeItem("loqo_admin_token");
    setAuthenticated(false);
    setOverview(null);
    setItems([]);
    setSelected(null);
    window.history.replaceState({}, "", "/admin/login");
  }

  async function changeStatus(item: Enquiry, nextStatus: string) {
    if (!isEnquirySection(section)) return;

    const currentSection: EnquirySection = section;

    try {
      const updated = await updateStatus(currentSection, item._id, nextStatus);

      setItems(current =>
        current.map(entry => entry._id === item._id ? updated : entry)
      );

      if (selected?._id === item._id) {
        setSelected(updated);
      }

      setNotice("Status updated successfully.");
      await refreshOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update status.");
    }
  }

  if (!authenticated || isLoginPath) {
    return (
      <AdminLogin
        onLogin={() => {
          setAuthenticated(true);
          window.history.replaceState({}, "", "/admin");
        }}
      />
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>LOQO</span>
          <small>ADMIN</small>
        </div>

        <div className="admin-side-label">WORKSPACE</div>

        <button
          className={section === "overview" ? "admin-nav active" : "admin-nav"}
          onClick={() => {
            setSection("overview");
            setSelected(null);
          }}
        >
          ◫ <span>Overview</span>
        </button>

        <button
          className={section === "quotations" ? "admin-nav active" : "admin-nav"}
          onClick={() => {
            setSection("quotations");
            setSelected(null);
          }}
        >
          ▤ <span>Quotations</span>
        </button>

        <button
          className={section === "contacts" ? "admin-nav active" : "admin-nav"}
          onClick={() => {
            setSection("contacts");
            setSelected(null);
          }}
        >
          ✉ <span>Messages</span>
        </button>

        <div className="admin-sidebar-bottom">
          <a href="/" className="admin-back-link">← View website</a>
          <button className="admin-logout" onClick={logout}>↪ Sign out</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">LOQO WORKSPACE</p>
            <h1>{title}</h1>
          </div>

          <div className="admin-top-right">
            <span className="admin-online-dot" />
            Admin
            <span className="admin-avatar">L</span>
          </div>
        </header>

        {error && (
          <div className="admin-alert admin-alert-wide">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {notice && (
          <div className="admin-notice">
            {notice}
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {section === "overview" && (
          <section>
            <p className="admin-muted admin-intro">
              Here is what's happening with your enquiries.
            </p>

            <div className="admin-stat-grid">
              <Stat label="Total quotations" value={overview?.quotationTotal} />
              <Stat label="Contact messages" value={overview?.contactTotal} />
              <Stat label="New enquiries" value={overview?.newEnquiries} />
              <Stat label="In progress" value={overview?.inProgress} />
            </div>

            <div className="admin-panel admin-overview-panel">
              <div>
                <h2>Your enquiry inbox</h2>
                <p className="admin-muted">
                  Choose a section to review incoming customer requests.
                </p>
              </div>

              <div className="admin-shortcuts">
                <button onClick={() => setSection("quotations")}>
                  <span>▤</span>
                  <b>Review quotations</b>
                  <small>Project requests and budgets</small>
                </button>

                <button onClick={() => setSection("contacts")}>
                  <span>✉</span>
                  <b>Read messages</b>
                  <small>General customer enquiries</small>
                </button>
              </div>
            </div>
          </section>
        )}

        {section !== "overview" && (
          <section className="admin-panel">
            <div className="admin-list-toolbar">
              <div>
                <h2>
                  {section === "quotations" ? "All quotation requests" : "All contact messages"}
                </h2>
                <p className="admin-muted">Showing up to 200 most recent records.</p>
              </div>

              <button className="admin-refresh" onClick={() => void refreshItems()}>
                ↻ Refresh
              </button>
            </div>

            <div className="admin-filters">
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search name, email or subject..."
              />

              <select value={status} onChange={e => setStatus(e.target.value)}>
                <option value="">All statuses</option>
                {(section === "quotations" ? quotationStatuses : contactStatuses).map(value => (
                  <option key={value} value={value}>{value}</option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="admin-empty">Loading enquiries...</div>
            ) : items.length === 0 ? (
              <div className="admin-empty">No enquiries found.</div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>{section === "quotations" ? "Project / Budget" : "Subject"}</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Details</th>
                    </tr>
                  </thead>

                  <tbody>
                    {items.map(item => (
                      <tr key={item._id}>
                        <td>
                          <b>{item.name}</b>
                          <small>{item.email}</small>
                        </td>

                        <td>
                          {section === "quotations" ? (
                            <>
                              {item.projectType}
                              <small>{item.budgetRange || "Budget not specified"}</small>
                            </>
                          ) : item.subject}
                        </td>

                        <td>{new Date(item.createdAt).toLocaleDateString()}</td>

                        <td>
                          <span className={`admin-status status-${item.status}`}>
                            {item.status}
                          </span>
                        </td>

                        <td>
                          <button className="admin-view-btn" onClick={() => setSelected(item)}>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      {selected && (
        <div className="admin-modal-backdrop" onClick={() => setSelected(null)}>
          <section className="admin-detail-modal" onClick={e => e.stopPropagation()}>
            <button className="admin-modal-close" onClick={() => setSelected(null)}>×</button>

            <p className="admin-eyebrow">ENQUIRY DETAILS</p>
            <h2>{selected.name}</h2>
            <p className="admin-muted">
              {selected.email}{selected.phone ? ` · ${selected.phone}` : ""}
            </p>

            {section === "quotations" ? (
              <>
                <Detail label="Project type" value={selected.projectType} />
                <Detail label="Budget" value={selected.budgetRange || "Not specified"} />
                <Detail label="Project details" value={selected.projectDetails} />
              </>
            ) : (
              <>
                <Detail label="Subject" value={selected.subject} />
                <Detail label="Message" value={selected.message} />
              </>
            )}

            <Detail label="Received" value={new Date(selected.createdAt).toLocaleString()} />

            <label className="admin-detail-label">Update status</label>
            <select
              value={selected.status}
              onChange={e => void changeStatus(selected, e.target.value)}
            >
              {(section === "quotations" ? quotationStatuses : contactStatuses).map(value => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </section>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value?: number }) {
  return (
    <div className="admin-stat-card">
      <span>{label}</span>
      <strong>{value ?? "—"}</strong>
      <small>Live database count</small>
    </div>
  );
}

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <div className="admin-detail-item">
      <span>{label}</span>
      <p>{value || "—"}</p>
    </div>
  );
}
