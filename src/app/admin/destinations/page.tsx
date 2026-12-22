"use client";

import StatusBadge from "@/components/admin/StatusBadge";
import { CIRCUITS, circuitBySlug } from "@/lib/circuits";
import { FormEvent, useEffect, useState } from "react";

type Destination = {
  id: number;
  name: string;
  country: string;
  description: string;
  image_url: string;
  circuit: string;
  status: string;
};

export default function DestinationsPage() {
  const [items, setItems] = useState<Destination[]>([]);
  const [modal, setModal] = useState<null | Partial<Destination>>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/admin/destinations");
    const data = await res.json();
    setItems(data.destinations ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  function openModal(destination?: Destination) {
    setError("");
    setPreview(destination?.image_url ?? null);
    setModal(destination ?? {});
  }

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const file = form.get("image");
    if ((!modal?.id && (!(file instanceof File) || file.size === 0))) {
      setError("Choose an image from your device.");
      setSaving(false);
      return;
    }
    if (file instanceof File && file.size === 0) form.delete("image");

    const url = modal?.id ? `/api/admin/destinations/${modal.id}` : "/api/admin/destinations";
    const res = await fetch(url, {
      method: modal?.id ? "PATCH" : "POST",
      body: form,
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) {
      setError(data.error || "Could not save this destination.");
      return;
    }
    setModal(null);
    setPreview(null);
    await load();
  }

  async function remove(id: number) {
    if (!confirm("Delete this destination?")) return;
    await fetch(`/api/admin/destinations/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Destinations</h1>
          <p className="text-sm text-slate-500">Add a site and choose the circuit it belongs to.</p>
        </div>
        <button onClick={() => openModal()} className="rounded-lg bg-[var(--gold)] px-4 py-2 text-sm font-semibold text-black">
          + Add Destination
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-slate-400">
            <tr>
              <th className="pb-3">Image</th>
              <th className="pb-3">Destination</th>
              <th className="pb-3">Circuit</th>
              <th className="pb-3">Country</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((d) => (
              <tr key={d.id} className="border-t border-slate-100">
                <td className="py-3">
                  <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-slate-100">
                    {d.image_url && (
                      <img src={d.image_url} alt={d.name} className="h-full w-full object-cover" />
                    )}
                  </div>
                </td>
                <td className="py-3 font-medium">{d.name}</td>
                <td className="py-3">{circuitBySlug(d.circuit)?.name ?? d.circuit}</td>
                <td className="py-3">{d.country}</td>
                <td className="py-3">
                  <StatusBadge status={d.status} />
                </td>
                <td className="py-3 space-x-3">
                  <button onClick={() => openModal(d)} className="text-[var(--gold-dark)] hover:underline">
                    Edit
                  </button>
                  <button onClick={() => remove(d.id)} className="text-rose-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-400">
                  No destinations yet. Add one or run the admin schema SQL.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            key={modal.id ?? "new"}
            onSubmit={save}
            className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6"
          >
            <h2 className="text-lg font-semibold">{modal.id ? "Edit Destination" : "Add Destination"}</h2>
            <input name="name" defaultValue={modal.name} required placeholder="Name" className="w-full rounded-lg border px-3 py-2 text-sm" />
            <input name="country" defaultValue={modal.country || "Tanzania"} placeholder="Country" className="w-full rounded-lg border px-3 py-2 text-sm" />
            <select
              name="circuit"
              required
              defaultValue={modal.circuit || ""}
              className="w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="" disabled>
                Select a circuit
              </option>
              {CIRCUITS.map((circuit) => (
                <option key={circuit.slug} value={circuit.slug}>
                  {circuit.name}
                </option>
              ))}
            </select>
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-500">Site image</label>
              {preview && (
                <img src={preview} alt="" className="h-28 w-full rounded-lg object-cover" />
              )}
              <input
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                required={!modal.id}
                className="w-full rounded-lg border px-3 py-2 text-sm"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setPreview(file ? URL.createObjectURL(file) : modal.image_url ?? null);
                }}
              />
              <p className="text-xs text-slate-400">Choose a photo from this device. JPG, PNG, WEBP, or GIF, up to 5MB.</p>
            </div>
            <textarea name="description" defaultValue={modal.description} placeholder="Description" className="w-full rounded-lg border px-3 py-2 text-sm" />
            <select name="status" defaultValue={modal.status || "active"} className="w-full rounded-lg border px-3 py-2 text-sm">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            {error && <p className="text-sm text-rose-600">{error}</p>}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModal(null)} className="rounded-lg border px-4 py-2 text-sm">
                Cancel
              </button>
              <button disabled={saving} className="rounded-lg bg-[var(--gold)] px-4 py-2 text-sm font-semibold">
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
