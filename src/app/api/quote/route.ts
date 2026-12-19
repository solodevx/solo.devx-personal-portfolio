import { NEEDS, FEATURES, BUDGETS, TIMELINES } from "@/data/quote";

// POST /api/quote: sends a Studio quote request to your Gmail via Resend

const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 3) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v: unknown, list: string[]) => (typeof v === "string" && list.includes(v) ? v : "");

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    return Response.json(
      { error: "The quote form isn't set up yet. Email me directly." },
      { status: 500 }
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(ip)) {
    return Response.json(
      { error: "Too many requests. Try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }

  if (str(body.website, 200)) return Response.json({ ok: true }); // bot trap

  const name = str(body.name, 80).replace(/[\r\n]+/g, " ");
  const email = str(body.email, 120);
  const phone = str(body.phone, 30);
  const company = str(body.company, 80).replace(/[\r\n]+/g, " ");
  const currentSite = str(body.currentSite, 200);
  const message = str(body.message, 4000);
  const need = pick(body.need, NEEDS);
  const budget = pick(body.budget, BUDGETS);
  const timeline = pick(body.timeline, TIMELINES);
  const features = Array.isArray(body.features)
    ? body.features.filter((f): f is string => typeof f === "string" && FEATURES.includes(f))
    : [];

  if (!name) return Response.json({ error: "Please add your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return Response.json({ error: "Please check your email address." }, { status: 400 });
  if (!need) return Response.json({ error: "Pick what you need." }, { status: 400 });
  if (message.length < 20)
    return Response.json(
      { error: "Tell me a little more about the project (20+ characters)." },
      { status: 400 }
    );
  if (body.privacy !== true)
    return Response.json({ error: "Please accept the privacy policy." }, { status: 400 });

  const sentAt = new Date().toLocaleString("en-GB", {
    timeZone: "Africa/Lagos",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const waDigits = phone.replace(/\D/g, "").replace(/^0/, "234");
  const rows: [string, string][] = [
    ["Email", email],
    ["WhatsApp", phone],
    ["Company", company],
    ["Needs", need],
    ["Features", features.join(", ")],
    ["Budget", budget],
    ["Timeline", timeline],
    ["Current site", currentSite],
  ];

  const text = [
    `New quote request from ${name} (${sentAt}, Lagos)`,
    ...rows.map(([k, v]) => `${k}: ${v || "-"}`),
    "",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "solo.devx <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Quote request from ${name} · ${need}${budget ? ` · ${budget}` : ""}`,
        html: renderEmail({
          name,
          email,
          waDigits,
          rows,
          need,
          features,
          budget,
          timeline,
          message,
          sentAt,
        }),
        text,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return Response.json(
        { error: "Couldn't send right now. Try WhatsApp instead." },
        { status: 502 }
      );
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: "Couldn't send right now. Try WhatsApp instead." },
      { status: 500 }
    );
  }
}

type EmailData = {
  name: string;
  email: string;
  waDigits: string;
  rows: [string, string][];
  need: string;
  features: string[];
  budget: string;
  timeline: string;
  message: string;
  sentAt: string;
};

// Same look as the contact enquiry email: tables and inline styles only
function renderEmail(d: EmailData) {
  const font = "font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif;";
  const mono = "font-family:'JetBrains Mono',Consolas,Menlo,monospace;";
  const chip = (t: string) =>
    `<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 12px;border-radius:999px;background:#efecfb;color:#3319a4;font-size:13px;${font}">${esc(t)}</span>`;
  const row = (k: string, v: string) =>
    `<tr><td style="padding:10px 0;border-bottom:1px solid #eeecf5;color:#8a84a8;font-size:12px;letter-spacing:.08em;text-transform:uppercase;${mono}width:150px;vertical-align:top">${k}</td>
     <td style="padding:10px 0;border-bottom:1px solid #eeecf5;color:#120d24;font-size:15px;${font}">${v ? esc(v) : "<span style='color:#8a84a8'>Not given</span>"}</td></tr>`;
  const btn = (href: string, label: string, bg: string) =>
    `<a href="${href}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 20px;border-radius:6px;background:${bg};color:#ffffff;text-decoration:none;font-size:13px;letter-spacing:.12em;${mono}">${label}</a>`;

  const replyHref = `mailto:${encodeURIComponent(d.email)}?subject=${encodeURIComponent("Re: your quote request")}`;
  const waHref = `https://wa.me/${d.waDigits}?text=${encodeURIComponent(`Hi ${d.name}, this is Solomon from solo.devx. Thanks for your quote request!`)}`;
  const chips = [d.need, ...d.features, d.budget, d.timeline].filter(Boolean).map(chip).join("");

  return `<!doctype html><html><body style="margin:0;padding:0;background:#f4f3f8">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f3f8;padding:32px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6e3f1">
  <tr><td style="background:#0b0a10;padding:22px 28px">
    <table role="presentation" width="100%"><tr>
      <td style="color:#ffffff;font-size:16px;font-weight:700;${font}">solo<span style="color:#b0a6dd">.</span>devx</td>
      <td align="right" style="color:#b0a6dd;font-size:11px;letter-spacing:.2em;${mono}">QUOTE REQUEST</td>
    </tr></table>
  </td></tr>
  <tr><td style="height:3px;background:#3319a4"></td></tr>
  <tr><td style="padding:28px">
    <p style="margin:0 0 4px;color:#8a84a8;font-size:12px;letter-spacing:.08em;${mono}">${esc(d.sentAt)} · LAGOS · VIA STUDIO</p>
    <h1 style="margin:0 0 16px;color:#120d24;font-size:24px;line-height:1.25;${font}">${esc(d.name)} wants a quote</h1>
    <div>${chips}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px">
      ${d.rows.map(([k, v]) => row(k, v)).join("")}
    </table>
    <p style="margin:24px 0 8px;color:#8a84a8;font-size:12px;letter-spacing:.08em;text-transform:uppercase;${mono}">Project details</p>
    <div style="padding:16px 18px;background:#f8f7fc;border-left:3px solid #3319a4;border-radius:0 8px 8px 0;color:#120d24;font-size:15px;line-height:1.6;white-space:pre-wrap;${font}">${esc(d.message)}</div>
    <div style="margin-top:24px">
      ${btn(replyHref, "REPLY BY EMAIL", "#3319a4")}
      ${d.waDigits.length >= 8 ? btn(waHref, "WHATSAPP THEM", "#1f9d55") : ""}
    </div>
  </td></tr>
  <tr><td style="padding:16px 28px;border-top:1px solid #eeecf5;color:#8a84a8;font-size:12px;${font}">
    Sent from the Studio quote form on solodevx.vercel.app. Hitting Reply answers ${esc(d.name)} directly.
  </td></tr>
</table>
</td></tr></table></body></html>`;
}