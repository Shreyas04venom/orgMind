import { useState } from "react";
import { RefreshCw, Plug, Shield, FileText, Users, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { useAuditLogs, useConnectors, useExperts, type AuditLogRow, type ConnectorRow, type ExpertRow } from "@/hooks/useLiveData";

const tabs = [
  { id: "connectors", label: "Data Connectors", icon: Plug },
  { id: "users", label: "User Management", icon: Users },
  { id: "audit", label: "Audit Log", icon: Shield },
];

export default function AdminPanel() {
  const { data: connectors = [], isLoading: connectorsLoading } = useConnectors();
  const { data: auditLogs = [], isLoading: auditLoading } = useAuditLogs();
  const { data: users = [], isLoading: usersLoading } = useExperts();
  const [tab, setTab] = useState("connectors");

  return (
    <div className="max-w-[1400px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin & Integrations</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage data connectors, users, and system configuration</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-secondary rounded-xl w-fit">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg font-medium transition-all ${
              tab === t.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {(connectorsLoading || auditLoading || usersLoading) && (
        <div className="glass-card p-4 text-sm text-muted-foreground">Loading admin data...</div>
      )}
      {!connectorsLoading && !auditLoading && !usersLoading && connectors.length === 0 && auditLogs.length === 0 && users.length === 0 && (
        <div className="glass-card p-4 text-sm text-muted-foreground">
          Admin data is empty. Check `connectors`, `audit_logs`, and `experts/profiles` seed data and admin RLS policies.
        </div>
      )}

      {/* Connectors Tab */}
      {tab === "connectors" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {connectors.map((c: ConnectorRow, i: number) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass-card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{c.name}</h3>
                      <p className="text-xs text-muted-foreground">Last sync: {c.lastSync}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-0.5 text-xs rounded-full font-medium ${
                    c.status === "connected" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                  }`}>{c.status}</span>
                </div>
                {c.status === "connected" && (
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground">{c.docs.toLocaleString()} documents indexed</span>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-primary/5 text-primary hover:bg-primary/10 transition-colors">
                      <RefreshCw className="w-3 h-3" /> Sync Now
                    </button>
                  </div>
                )}
                {c.status === "disconnected" && (
                  <button className="w-full mt-3 py-2 text-xs rounded-lg border border-primary/20 text-primary hover:bg-primary/5 transition-colors font-medium">
                    Connect
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          {/* Sync Status */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-primary" />
              <h2 className="text-base font-semibold text-foreground">Ingestion Logs</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Source</th>
                    <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                    <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Documents</th>
                    <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Duration</th>
                    <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.slice(0, 8).map((log: AuditLogRow, i: number) => (
                    <tr key={i} className="border-b border-border last:border-0">
                      <td className="py-2.5 text-foreground">{log.entity ?? "-"}</td>
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                          (log.action ?? "").toLowerCase().includes("error") ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
                        }`}>{log.action ?? "Success"}</span>
                      </td>
                      <td className="py-2.5 text-muted-foreground">{log.docs ?? "-"}</td>
                      <td className="py-2.5 text-muted-foreground font-mono text-xs">{log.duration ?? "-"}</td>
                      <td className="py-2.5 text-muted-foreground">{log.date ?? log.created_at ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {tab === "users" && (
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">Users & Roles</h2>
            <button className="gradient-bg px-4 py-2 text-xs rounded-lg text-primary-foreground font-medium hover:opacity-90 transition-opacity">
              Invite User
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</th>
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Role</th>
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u: ExpertRow) => (
                  <tr key={u.id} className="border-b border-border last:border-0">
                    <td className="py-2.5 font-medium text-foreground">{u.name}</td>
                    <td className="py-2.5 text-muted-foreground">{u.email}</td>
                    <td className="py-2.5">
                      <span className={`px-2.5 py-0.5 text-xs rounded-full font-medium ${
                        u.role === "Admin" ? "bg-primary/10 text-primary" :
                        u.role === "Manager" ? "bg-accent/10 text-accent" :
                        "bg-secondary text-muted-foreground"
                      }`}>{u.role}</span>
                    </td>
                    <td className="py-2.5">
                      <span className={`w-2 h-2 rounded-full inline-block mr-1.5 ${u.status === "Active" ? "bg-success" : "bg-muted-foreground"}`} />
                      <span className="text-muted-foreground">{u.status}</span>
                    </td>
                    <td className="py-2.5 text-muted-foreground">{u.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Audit Tab */}
      {tab === "audit" && (
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-primary" />
            <h2 className="text-base font-semibold text-foreground">Audit Log</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">User</th>
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Action</th>
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Entity</th>
                  <th className="text-left py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} className="border-b border-border last:border-0">
                    <td className="py-2.5 font-medium text-foreground">{log.user}</td>
                    <td className="py-2.5 text-muted-foreground">{log.action}</td>
                    <td className="py-2.5 text-foreground">{log.entity}</td>
                    <td className="py-2.5 text-muted-foreground font-mono text-xs">{log.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
