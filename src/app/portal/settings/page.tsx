"use client";

import { useState, useEffect, useCallback } from "react";
import type { SanggunianMemberData, SiteConfig, OrdinancePublishConfig } from "@/types";

type Tab = "members" | "site" | "ordinances";

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("members");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage landing page content, member profiles, and ordinance publishing
      </p>

      {/* Tab Navigation */}
      <div className="mt-6 flex gap-1 border-b">
        {(["members", "site", "ordinances"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors ${
              tab === t
                ? "border-b-2 border-foreground text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "members" ? "Members" : t === "site" ? "Site Settings" : "Ordinance Publishing"}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "members" && <MembersTab />}
        {tab === "site" && <SiteTab />}
        {tab === "ordinances" && <OrdinanceTab />}
      </div>
    </div>
  );
}

function MembersTab() {
  const [members, setMembers] = useState<SanggunianMemberData[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadMembers = useCallback(async () => {
    const res = await fetch("/api/admin/members");
    if (res.ok) setMembers(await res.json());
  }, []);

  useEffect(() => { loadMembers(); }, [loadMembers]); // eslint-disable-line react-hooks/set-state-in-effect

  const saveMember = async (member: SanggunianMemberData) => {
    setSaving(true);
    await fetch("/api/admin/members", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(member),
    });
    setSaving(false);
    setEditing(null);
    loadMembers();
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        Edit member profiles displayed on the landing page. Changes are saved to the data file and reflected immediately.
      </p>
      <div className="rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">#</th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">Name</th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">Position</th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">Committee</th>
              <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.sort((a, b) => a.order - b.order).map((m) => (
              <tr key={m.id} className="border-b last:border-0">
                {editing === m.id ? (
                  <EditableRow
                    member={m}
                    onSave={saveMember}
                    onCancel={() => setEditing(null)}
                    saving={saving}
                  />
                ) : (
                  <>
                    <td className="px-4 py-2.5 text-muted-foreground">{m.order}</td>
                    <td className="px-4 py-2.5 font-medium">
                      {m.honorific} {m.name}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground">{m.position}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{m.committee}</td>
                    <td className="px-4 py-2.5 text-right">
                      <button
                        onClick={() => setEditing(m.id)}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700"
                      >
                        Edit
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EditableRow({
  member,
  onSave,
  onCancel,
  saving,
}: {
  member: SanggunianMemberData;
  onSave: (m: SanggunianMemberData) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState(member);

  return (
    <>
      <td className="px-4 py-2">
        <input
          type="number"
          value={form.order}
          onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
          className="w-12 rounded border px-2 py-1 text-xs"
        />
      </td>
      <td className="px-4 py-2">
        <div className="flex gap-1">
          <input
            value={form.honorific}
            onChange={(e) => setForm({ ...form, honorific: e.target.value })}
            placeholder="Hon."
            className="w-14 rounded border px-2 py-1 text-xs"
          />
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="flex-1 rounded border px-2 py-1 text-xs"
          />
        </div>
      </td>
      <td className="px-4 py-2">
        <input
          value={form.position}
          onChange={(e) => setForm({ ...form, position: e.target.value })}
          className="w-full rounded border px-2 py-1 text-xs"
        />
      </td>
      <td className="px-4 py-2">
        <input
          value={form.committee}
          onChange={(e) => setForm({ ...form, committee: e.target.value })}
          className="w-full rounded border px-2 py-1 text-xs"
        />
      </td>
      <td className="px-4 py-2 text-right">
        <div className="flex justify-end gap-1">
          <button
            onClick={() => onSave(form)}
            disabled={saving}
            className="rounded bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "..." : "Save"}
          </button>
          <button
            onClick={onCancel}
            className="rounded border px-2.5 py-1 text-xs font-medium hover:bg-muted"
          >
            Cancel
          </button>
        </div>
      </td>
    </>
  );
}

function SiteTab() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/site-config")
      .then((r) => r.json())
      .then(setConfig);
  }, []);

  const save = async () => {
    if (!config) return;
    setSaving(true);
    await fetch("/api/admin/site-config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!config) return <p className="text-sm text-muted-foreground">Loading...</p>;

  const fields: { key: keyof SiteConfig; label: string; type?: "textarea" }[] = [
    { key: "municipalityName", label: "Municipality Name" },
    { key: "province", label: "Province" },
    { key: "region", label: "Region" },
    { key: "tagline", label: "Tagline" },
    { key: "aboutText", label: "About Text", type: "textarea" },
    { key: "contactEmail", label: "Email" },
    { key: "contactPhone", label: "Phone" },
    { key: "address", label: "Address" },
    { key: "founded", label: "Founded" },
    { key: "population", label: "Population" },
    { key: "area", label: "Area" },
    { key: "incomeClass", label: "Income Class" },
  ];

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Edit the site metadata displayed on the landing page.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              {f.label}
            </label>
            {f.type === "textarea" ? (
              <textarea
                value={String(config[f.key])}
                onChange={(e) => setConfig({ ...config, [f.key]: e.target.value })}
                rows={3}
                className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
            ) : (
              <input
                value={String(config[f.key])}
                onChange={(e) => setConfig({ ...config, [f.key]: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
        {saved && <span className="text-xs text-emerald-600">Saved successfully</span>}
      </div>
    </div>
  );
}

function OrdinanceTab() {
  const [config, setConfig] = useState<OrdinancePublishConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/ordinance-config")
      .then((r) => r.json())
      .then(setConfig);
  }, []);

  const save = async () => {
    if (!config) return;
    setSaving(true);
    await fetch("/api/admin/ordinance-config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!config) return <p className="text-sm text-muted-foreground">Loading...</p>;

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Control which ordinances appear in the public Ordinance Library on the landing page.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            From Year
          </label>
          <input
            type="number"
            value={config.defaultYearRange[0]}
            onChange={(e) =>
              setConfig({
                ...config,
                defaultYearRange: [parseInt(e.target.value) || 2019, config.defaultYearRange[1]],
              })
            }
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            To Year
          </label>
          <input
            type="number"
            value={config.defaultYearRange[1]}
            onChange={(e) =>
              setConfig({
                ...config,
                defaultYearRange: [config.defaultYearRange[0], parseInt(e.target.value) || 2025],
              })
            }
            className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-muted-foreground">
          Excluded Ordinance IDs (comma-separated)
        </label>
        <input
          value={config.excludedIds.join(", ")}
          onChange={(e) =>
            setConfig({
              ...config,
              excludedIds: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
            })
          }
          placeholder="e.g., ord-MO-01-S2020, ord-AO-02-S2019"
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-muted-foreground">
          Force-Included Ordinance IDs (comma-separated, shown even outside year range)
        </label>
        <input
          value={config.includedIds.join(", ")}
          onChange={(e) =>
            setConfig({
              ...config,
              includedIds: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
            })
          }
          placeholder="e.g., ord-MO-002-S1993"
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
        {saved && <span className="text-xs text-emerald-600">Saved successfully</span>}
      </div>
    </div>
  );
}
