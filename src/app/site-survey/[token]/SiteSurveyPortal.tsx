"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { makeDisplayCopy } from "@/lib/admin/survey-photos";
import {
  ITEM_FIELDS, SITE_SURVEY_BUCKET,
  type SiteSurveyDecision, type SiteSurveyItem, type SiteSurveyPhoto,
} from "@/lib/site-survey";

type Status = SiteSurveyItem["status"];
type Filter = "all" | "A" | "B" | "P" | "S" | "nophoto" | "open" | "outstanding";
type Answers = Record<string, { text: string; qty?: string }>;
type Pending = { key: string; itemId: string; kind: "nameplate" | "general"; file: File; state: "uploading" | "failed"; reason?: string };

const STATUS: Record<Status, string> = { open: "Open", done: "Done", notseen: "Not seen" };
const STATUS_STYLE: Record<Status, string> = {
  open: "border-neutral-300 text-neutral-700",
  done: "border-navy bg-navy text-white",
  notseen: "border-black bg-black text-white",
};
const PRI_LABEL = { A: "A", B: "B", P: "Ph", S: "Sp" } as const;
const PRI_TITLE = { A: "Do on this visit", B: "If time allows", P: "Photograph only", S: "Documents only" } as const;
const answered = (it: SiteSurveyItem) => (it.questions ?? []).filter((q) => { const a = it.answers?.[q.key]; return a && (a.text || a.qty); }).length;
const FIELD_LABEL: Record<(typeof ITEM_FIELDS)[number], string> = {
  maker: "Maker (as on the plate)", model: "Model or type", serial: "Serial number",
  deck: "Deck", space: "Space", frame: "Frame", notes: "Notes: answer to the check, other plate data, condition",
};
const NAME_KEY = "fm-site-survey-name";

export function SiteSurveyPortal({ token, title, vessel }: { token: string; title: string; vessel: string }) {
  const api = `/api/site-survey/${token}`;
  const [items, setItems] = useState<SiteSurveyItem[]>([]);
  const [photos, setPhotos] = useState<SiteSurveyPhoto[]>([]);
  const [decisions, setDecisions] = useState<SiteSurveyDecision[]>([]);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");
  const [tab, setTab] = useState<"list" | "decisions" | "export">("list");
  const [filter, setFilter] = useState<Filter>("open");
  const [q, setQ] = useState("");
  const [deck, setDeck] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending[]>([]);
  const [name, setName] = useState("");
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const say = useCallback((m: string) => {
    setToast(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const r = await fetch(api, { cache: "no-store" });
      if (!r.ok) throw new Error();
      const d = await r.json();
      setItems(d.items); setPhotos(d.photos); setDecisions(d.decisions); setLoadState("ready");
    } catch {
      setLoadState((s) => (s === "ready" ? s : "error"));
    }
  }, [api]);

  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => { try { setName(localStorage.getItem(NAME_KEY) ?? ""); } catch { /* storage blocked */ } }, []);
  const saveName = (v: string) => { setName(v); try { localStorage.setItem(NAME_KEY, v); } catch { /* storage blocked */ } };

  const photosByItem = useMemo(() => {
    const m = new Map<string, SiteSurveyPhoto[]>();
    for (const p of photos) m.set(p.item_id, [...(m.get(p.item_id) ?? []), p]);
    return m;
  }, [photos]);

  const decks = useMemo(() => [...new Set(items.map((i) => i.held_deck || "No location held"))], [items]);
  const counts = useMemo(() => ({
    done: items.filter((i) => i.status !== "open").length,
    open: items.filter((i) => i.status === "open").length,
    photos: photos.length,
  }), [items, photos]);

  const visible = useMemo(() => items.filter((it) => {
    const np = photosByItem.get(it.id)?.length ?? 0;
    if (filter === "A" || filter === "B" || filter === "P" || filter === "S") { if (it.pri !== filter) return false; }
    else if (filter === "outstanding") { if (!(it.questions?.length) || answered(it) >= it.questions.length) return false; }
    else if (filter === "nophoto") { if (it.photo_held || np) return false; }
    else if (filter === "open") { if (it.status !== "open") return false; }
    if (deck && (it.held_deck || "No location held") !== deck) return false;
    if (q) {
      const hay = [it.name, it.held_model, it.held_serial, it.held_space, it.maker, it.model, it.serial, it.notes].join(" ").toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  }), [items, photosByItem, filter, deck, q]);

  const groups = useMemo(() => {
    const out: { key: string; items: SiteSurveyItem[] }[] = [];
    for (const it of visible) {
      const key = (it.held_deck || "No location held") + (it.held_space ? `, ${it.held_space}` : "");
      if (out.at(-1)?.key !== key) out.push({ key, items: [] });
      out.at(-1)!.items.push(it);
    }
    return out;
  }, [visible]);

  async function post(body: Record<string, unknown>) {
    const r = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, by: name }) });
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }

  async function saveItem(id: string, fields: Record<string, string>, status: Status, answers: Answers) {
    try {
      const { item } = await post({ action: "saveItem", id, fields, status, answers });
      setItems((xs) => xs.map((x) => (x.id === id ? item : x)));
      say("Saved");
      return true;
    } catch {
      say("Not saved. Check the signal and press Save again.");
      return false;
    }
  }

  async function upload(itemId: string, kind: Pending["kind"], files: File[]) {
    const supabase = getSupabaseBrowser();
    for (const file of files) {
      const key = `${itemId}-${Date.now()}-${Math.random()}`;
      setPending((p) => [...p, { key, itemId, kind, file, state: "uploading" }]);
      let stage = "upload slot";
      try {
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
        const urls = await post({ action: "uploadUrls", itemId, ext });
        stage = "sending photo";
        const bucket = supabase.storage.from(SITE_SURVEY_BUCKET);
        const up = await bucket.uploadToSignedUrl(urls.original.path, urls.original.token, file, { contentType: file.type || "application/octet-stream" });
        if (up.error) throw up.error;
        // Register the photo as soon as the original is stored, then add the
        // smaller display copy if the phone can make one within 20 seconds.
        stage = "recording photo";
        const { id: photoId } = await post({ action: "addPhoto", itemId, kind, path: urls.original.path, displayPath: null, fileName: file.name, size: file.size });
        setPending((p) => p.filter((x) => x.key !== key));
        say("Photo saved");
        const copy = await Promise.race([makeDisplayCopy(file), new Promise<null>((r) => setTimeout(() => r(null), 20000))]);
        if (copy) {
          const d = await bucket.uploadToSignedUrl(urls.display.path, urls.display.token, copy.blob, { contentType: "image/jpeg" });
          if (!d.error) await post({ action: "setDisplay", id: photoId, displayPath: urls.display.path }).catch(() => {});
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        setPending((p) => p.map((x) => (x.key === key ? { ...x, state: "failed", reason: stage } : x)));
        // Report the failure so it shows in the server log.
        post({ action: "clientError", stage, message, itemId, fileType: file.type, fileSize: file.size, fileName: file.name, ua: navigator.userAgent }).catch(() => {});
      }
    }
    refresh();
  }

  function retry(p: Pending) {
    setPending((xs) => xs.filter((x) => x.key !== p.key));
    upload(p.itemId, p.kind, [p.file]);
  }

  async function saveDecision(id: string, answer: string, settled: boolean) {
    try {
      const { decision } = await post({ action: "saveDecision", id, answer, settled });
      setDecisions((xs) => xs.map((x) => (x.id === id ? decision : x)));
      say("Saved");
    } catch {
      say("Not saved. Check the signal and press Save again.");
    }
  }

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-white text-black antialiased">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-5 sm:px-6" style={{ paddingLeft: "max(16px, env(safe-area-inset-left))", paddingRight: "max(16px, env(safe-area-inset-right))" }}>
        <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-navy pb-4">
          <div className="flex items-center gap-4">
            <Image src="/logos/foreland-marine-color.png" alt="Foreland Marine" width={150} height={40} className="h-9 w-auto" priority />
            <div className="border-l border-neutral-300 pl-4">
              <h1 className="text-lg font-semibold leading-tight text-navy">{vessel || title}</h1>
              <p className="text-sm text-neutral-600">{vessel ? title : "Site survey"}</p>
            </div>
          </div>
          <dl className="flex gap-6 text-sm tabular-nums">
            {[["Done", counts.done], ["Open", counts.open], ["Photos", counts.photos]].map(([k, v]) => (
              <div key={k as string}><dt className="text-neutral-500">{k}</dt><dd className="text-xl font-semibold text-black">{v}</dd></div>
            ))}
          </dl>
        </header>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <label htmlFor="ss-name" className="text-neutral-600">Your name</label>
          <input id="ss-name" value={name} onChange={(e) => saveName(e.target.value)} placeholder="Recorded with each entry"
            className="min-w-0 flex-1 rounded border border-neutral-300 px-3 py-2 text-black focus:border-navy focus:outline-none placeholder:text-neutral-400 sm:max-w-xs" />
        </div>

        <nav className="mt-5 flex gap-1 overflow-x-auto border-b border-neutral-200" role="tablist">
          {([["list", "Equipment"], ["decisions", "Captain decisions"], ["export", "Export"]] as const).filter(([k]) => k !== "decisions" || decisions.length > 0).map(([k, label]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className={`whitespace-nowrap border-b-[3px] px-4 py-2.5 text-sm ${tab === k ? "border-navy font-semibold text-navy" : "border-transparent text-neutral-600 hover:text-black"}`}>
              {label}
            </button>
          ))}
        </nav>

        {loadState === "loading" && <p className="py-10 text-neutral-600">Loading the equipment list.</p>}
        {loadState === "error" && <p className="py-10 text-neutral-600">The list could not be loaded. Check the signal and reload the page.</p>}

        {loadState === "ready" && tab === "list" && (
          <section>
            <div className="mt-4 flex flex-wrap gap-2">
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search equipment, maker or serial" aria-label="Search"
                className="min-w-0 flex-[1_1_220px] rounded border border-neutral-300 px-3 py-2 text-sm focus:border-navy focus:outline-none placeholder:text-neutral-400" />
              <select value={deck} onChange={(e) => setDeck(e.target.value)} aria-label="Deck"
                className="rounded border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-navy focus:outline-none placeholder:text-neutral-400">
                <option value="">All decks</option>
                {decks.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter">
              {([["open", "Not done"], ["all", "All"], ["A", "A: this visit"], ["B", "B: if time"], ["P", "Photo only"], ["S", "Documents only"], ["outstanding", "Questions unanswered"], ["nophoto", "No photo yet"]] as const).map(([k, label]) => (
                <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${filter === k ? "border-navy bg-navy text-white" : "border-neutral-300 text-black hover:border-navy"}`}>
                  {label}
                </button>
              ))}
            </div>
            {!groups.length && <p className="py-8 text-neutral-600">No items match this filter.</p>}
            {groups.map((g) => (
              <div key={g.key} className="mt-6">
                <h2 className="mb-1 text-xs font-bold uppercase tracking-[0.08em] text-navy">{g.key}</h2>
                <ul className="border-t border-black">
                  {g.items.map((it) => (
                    <ItemRow key={it.id} it={it} photos={photosByItem.get(it.id) ?? []} pending={pending.filter((p) => p.itemId === it.id)}
                      open={open === it.id} onToggle={() => setOpen(open === it.id ? null : it.id)}
                      onSave={saveItem} onUpload={upload} onRetry={retry} />
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {loadState === "ready" && tab === "decisions" && (
          <section className="mt-4">
            <p className="text-sm text-neutral-600">Decisions needed from the captain to finish the job. Record the answer and tick it when settled.</p>
            <div className="mt-2 border-t border-black">
              {decisions.map((d) => <DecisionRow key={d.id} d={d} onSave={saveDecision} />)}
            </div>
          </section>
        )}

        {loadState === "ready" && tab === "export" && (
          <section className="mt-5 max-w-prose space-y-4 text-[15px]">
            <p>Everything recorded here is held by Foreland Marine. Nothing is sent to DeepBlue or any other system. Foreland reviews the readings and photographs, then loads the accepted data into the PMS.</p>
            <table className="text-sm tabular-nums">
              <tbody>
                {[["Items", items.length], ["Done", items.filter((i) => i.status === "done").length], ["Not seen", items.filter((i) => i.status === "notseen").length],
                  ["Photos", photos.length],
                  ["Questions answered", `${items.reduce((n, i) => n + answered(i), 0)} of ${items.reduce((n, i) => n + (i.questions?.length ?? 0), 0)}`],
                  ...(decisions.length ? [["Decisions settled", `${decisions.filter((d) => d.settled).length} of ${decisions.length}`]] : [])].map(([k, v]) => (
                  <tr key={k as string} className="border-b border-neutral-200"><td className="py-1.5 pr-8">{k}</td><td className="py-1.5 font-semibold">{v}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-wrap gap-2">
              <a href={`${api}?format=csv`} className="inline-block rounded bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-black">Download readings (CSV)</a>
              <a href={`${api}?format=answers`} className="inline-block rounded border border-navy px-4 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Download outstanding information (CSV)</a>
            </div>
          </section>
        )}
      </div>
      {toast && (
        <div role="status" className="fixed bottom-4 left-1/2 z-[80] -translate-x-1/2 rounded bg-black px-4 py-2 text-sm text-white" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>{toast}</div>
      )}
    </div>
  );
}

function ItemRow({ it, photos, pending, open, onToggle, onSave, onUpload, onRetry }: {
  it: SiteSurveyItem; photos: SiteSurveyPhoto[]; pending: Pending[]; open: boolean; onToggle: () => void;
  onSave: (id: string, fields: Record<string, string>, status: Status, answers: Answers) => Promise<boolean>;
  onUpload: (id: string, kind: Pending["kind"], files: File[]) => void; onRetry: (p: Pending) => void;
}) {
  const serial = it.serial || it.held_serial;
  const nq = it.questions?.length ?? 0;
  const na = answered(it);
  const camText = photos.length ? `${photos.length} photo${photos.length > 1 ? "s" : ""}` : it.photo_held ? "photo on file" : "no photo";
  return (
    <li className="border-b border-neutral-200">
      <button onClick={onToggle} aria-expanded={open}
        className="grid w-full grid-cols-[34px_1fr_auto] items-start gap-3 px-1 py-3 text-left hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy">
        <span title={PRI_TITLE[it.pri]}
          className={`mt-0.5 rounded py-0.5 text-center font-mono text-xs font-bold ${it.pri === "A" ? "bg-navy text-white" : it.pri === "B" ? "border border-navy text-navy" : it.pri === "S" ? "bg-black text-white" : "border border-black text-black"}`}>
          {PRI_LABEL[it.pri]}
        </span>
        <span className="min-w-0">
          <span className="block break-words font-semibold">{it.name}</span>
          {(it.held_model || serial) && (
            <span className="block break-words text-sm text-neutral-600">
              {it.held_model}{it.held_model && serial ? "  " : ""}{serial && <span className="font-mono text-xs">s/n {serial}</span>}
            </span>
          )}
        </span>
        <span className="flex flex-wrap items-center justify-end gap-2">
          {nq > 0 && <span className={`whitespace-nowrap text-xs ${na >= nq ? "text-navy" : "text-neutral-500"}`}>{na}/{nq} answered</span>}
          <span className="whitespace-nowrap text-xs text-neutral-500">{camText}</span>
          <span className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-xs ${STATUS_STYLE[it.status]}`}>{STATUS[it.status]}</span>
        </span>
      </button>
      {open && <ItemPanel it={it} photos={photos} pending={pending} onSave={onSave} onUpload={onUpload} onRetry={onRetry} />}
    </li>
  );
}

function ItemPanel({ it, photos, pending, onSave, onUpload, onRetry }: {
  it: SiteSurveyItem; photos: SiteSurveyPhoto[]; pending: Pending[];
  onSave: (id: string, fields: Record<string, string>, status: Status, answers: Answers) => Promise<boolean>;
  onUpload: (id: string, kind: Pending["kind"], files: File[]) => void; onRetry: (p: Pending) => void;
}) {
  const [fields, setFields] = useState<Record<string, string>>(() => Object.fromEntries(ITEM_FIELDS.map((f) => [f, it[f] ?? ""])));
  const [status, setStatus] = useState<Status>(it.status);
  const [answers, setAnswers] = useState<Answers>(() => ({ ...(it.answers ?? {}) }));
  const setAnswer = (k: string, patch: Partial<{ text: string; qty: string }>) =>
    setAnswers((a) => ({ ...a, [k]: { text: a[k]?.text ?? "", qty: a[k]?.qty ?? "", ...patch } }));
  const groups = [...new Set((it.questions ?? []).map((q) => q.group))];
  const [saving, setSaving] = useState(false);
  const nameplate = useRef<HTMLInputElement>(null);
  const general = useRef<HTMLInputElement>(null);
  const held: Partial<Record<(typeof ITEM_FIELDS)[number], string>> = { model: it.held_model, serial: it.held_serial, deck: it.held_deck, space: it.held_space };

  return (
    <div className="grid gap-4 px-1 pb-6 sm:pl-12">
      <div className="whitespace-pre-line border-l-4 border-navy bg-neutral-50 px-3 py-2.5 text-[15px]">
        {it.todo || "Read the plate and photograph the unit."}
        {it.why && <span className="mt-1.5 block text-xs text-neutral-600">Why: {it.why}{it.in_register ? "" : ". Not a single register record; note what you find."}</span>}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {ITEM_FIELDS.map((f) => (
          <label key={f} htmlFor={`f-${it.id}-${f}`} className={`grid content-start gap-1 text-xs text-neutral-600 ${f === "notes" ? "sm:col-span-2" : ""}`}>
            {FIELD_LABEL[f]}
            {f === "notes" ? (
              <textarea id={`f-${it.id}-${f}`} rows={3} value={fields[f]} onChange={(e) => setFields({ ...fields, [f]: e.target.value })}
                className="rounded border border-neutral-300 px-3 py-2 text-[15px] text-black focus:border-navy focus:outline-none placeholder:text-neutral-400" />
            ) : (
              <input id={`f-${it.id}-${f}`} value={fields[f]} onChange={(e) => setFields({ ...fields, [f]: e.target.value })} autoComplete="off"
                autoCapitalize={f === "serial" ? "characters" : "sentences"}
                className="rounded border border-neutral-300 px-3 py-2 text-[15px] text-black focus:border-navy focus:outline-none placeholder:text-neutral-400" />
            )}
            {held[f] && <span className="font-mono text-[11px] text-neutral-500">held: {held[f]}</span>}
          </label>
        ))}
      </div>

      {groups.length > 0 && (
        <div className="grid gap-3">
          <h3 className="text-sm font-semibold text-navy">Outstanding information</h3>
          {groups.map((g) => (
            <div key={g} className="grid gap-0">
              <h4 className="border-b border-black pb-1 text-xs font-bold uppercase tracking-[0.06em] text-black">{g}</h4>
              {(it.questions ?? []).filter((q) => q.group === g).map((q) => (
                <div key={q.key} className="grid gap-2 border-b border-neutral-200 py-2.5 sm:grid-cols-[1fr_minmax(0,220px)_80px] sm:items-start sm:gap-3">
                  <div className="min-w-0 text-sm">
                    <span className="block font-medium">{q.label}</span>
                    {q.held && <span className="block font-mono text-[11px] text-neutral-500">held: {q.held}</span>}
                    <span className="block text-xs text-neutral-600">{q.ask}</span>
                  </div>
                  <label className="grid content-start gap-0.5 text-[11px] text-neutral-500">
                    {g === "Documents" ? "On board? Title or number" : "Part number or answer"}
                    <input value={answers[q.key]?.text ?? ""} onChange={(e) => setAnswer(q.key, { text: e.target.value })} autoComplete="off"
                      className="rounded border border-neutral-300 px-2.5 py-1.5 text-sm text-black focus:border-navy focus:outline-none placeholder:text-neutral-400" />
                  </label>
                  {q.qty ? (
                    <label className="grid content-start gap-0.5 text-[11px] text-neutral-500">
                      On board
                      <input value={answers[q.key]?.qty ?? ""} onChange={(e) => setAnswer(q.key, { qty: e.target.value })} inputMode="decimal" autoComplete="off"
                        className="rounded border border-neutral-300 px-2.5 py-1.5 text-sm tabular-nums text-black focus:border-navy focus:outline-none" />
                    </label>
                  ) : <span className="hidden sm:block" />}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      <div className="inline-flex w-fit overflow-hidden rounded border border-neutral-300" role="group" aria-label="Status">
        {(Object.keys(STATUS) as Status[]).map((s) => (
          <button key={s} aria-pressed={status === s} onClick={() => setStatus(s)}
            className={`border-l border-neutral-300 px-4 py-2 text-sm first:border-l-0 ${status === s ? (s === "notseen" ? "bg-black text-white" : s === "done" ? "bg-navy text-white" : "bg-neutral-100 font-semibold") : "bg-white text-black"}`}>
            {STATUS[s]}
          </button>
        ))}
      </div>

      <div className="grid gap-2">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => nameplate.current?.click()} className="rounded border border-navy px-4 py-2 text-sm text-navy hover:bg-navy hover:text-white">Add nameplate photo</button>
          <button onClick={() => general.current?.click()} className="rounded border border-black px-4 py-2 text-sm text-black hover:bg-black hover:text-white">Add general photo</button>
          <input ref={nameplate} type="file" accept="image/*" multiple hidden onChange={(e) => { onUpload(it.id, "nameplate", [...(e.target.files ?? [])]); e.target.value = ""; }} />
          <input ref={general} type="file" accept="image/*" multiple hidden onChange={(e) => { onUpload(it.id, "general", [...(e.target.files ?? [])]); e.target.value = ""; }} />
        </div>
        <div className="flex flex-wrap gap-2">
          {!photos.length && !pending.length && <span className="text-sm text-neutral-500">No photos yet.</span>}
          {photos.map((p) => (
            <a key={p.id} href={p.full_url ?? p.url ?? undefined} target="_blank" rel="noopener noreferrer" className="grid w-24 gap-0.5 text-[11px] text-neutral-600">
              <span className="block h-24 w-24 overflow-hidden rounded border border-neutral-300 bg-neutral-100">
                {p.url && /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.url} alt={`${p.kind} photo`} loading="lazy" className="h-full w-full object-cover" />}
              </span>
              {p.kind}
            </a>
          ))}
          {pending.map((p) => (
            <span key={p.key} className="grid w-24 gap-1 text-[11px] text-neutral-600">
              <span className="grid h-24 w-24 place-items-center rounded border border-dashed border-neutral-400 p-1 text-center">
                {p.state === "uploading" ? "Uploading" : `Not uploaded (${p.reason ?? "error"})`}
              </span>
              {p.state === "failed" ? <button onClick={() => onRetry(p)} className="rounded border border-navy py-0.5 text-navy">Retry</button> : p.kind}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button disabled={saving} onClick={async () => { setSaving(true); await onSave(it.id, fields, status, answers); setSaving(false); }}
          className="rounded bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-black disabled:opacity-50">
          {saving ? "Saving" : "Save"}
        </button>
        {it.updated_at && <span className="text-xs text-neutral-500">Last saved {new Date(it.updated_at).toLocaleString()}{it.updated_by ? ` by ${it.updated_by}` : ""}</span>}
      </div>
    </div>
  );
}

function DecisionRow({ d, onSave }: { d: SiteSurveyDecision; onSave: (id: string, answer: string, settled: boolean) => Promise<void> }) {
  const [answer, setAnswer] = useState(d.answer);
  const [settled, setSettled] = useState(d.settled);
  return (
    <div className="grid gap-2 border-b border-neutral-200 py-4">
      <span className="text-xs font-bold uppercase tracking-[0.06em] text-navy">{d.area}</span>
      <p className="text-[15px]">{d.question}</p>
      <label htmlFor={`d-${d.id}`} className="sr-only">Answer</label>
      <textarea id={`d-${d.id}`} rows={2} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Answer"
        className="rounded border border-neutral-300 px-3 py-2 text-[15px] focus:border-navy focus:outline-none placeholder:text-neutral-400" />
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={settled} onChange={(e) => setSettled(e.target.checked)} className="h-4 w-4 accent-[#033269]" /> Settled</label>
        <button onClick={() => onSave(d.id, answer, settled)} className="rounded border border-navy px-4 py-1.5 text-sm text-navy hover:bg-navy hover:text-white">Save</button>
      </div>
    </div>
  );
}
