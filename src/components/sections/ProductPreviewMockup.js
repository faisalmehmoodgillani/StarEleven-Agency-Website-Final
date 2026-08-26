"use client";

/**
 * Abstract "product preview" mockup standing in for a real screenshot
 * until StarEleven Hub actually exists. Explicitly labeled as sample/
 * illustrative data (audit fix) so visitors never mistake this for real
 * live statistics — this is a mockup of what the dashboard will look
 * like, not a working product yet.
 */
export default function ProductPreviewMockup() {
  const automations = [
    { label: "WhatsApp Support Bot", status: "Active" },
    { label: "Lead Router", status: "Active" },
    { label: "Weekly Report", status: "Scheduled" },
  ];

  const bars = [40, 65, 50, 80, 60, 90, 70];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-bg-surface to-[#141414] border border-white/5 rounded-xl shadow-2xl shadow-black/40">
      <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-lime to-electric-yellow z-10" />

      {/* window chrome */}
      <div className="flex items-center justify-between gap-xs px-md py-sm border-b border-border-subtle bg-bg-secondary/70">
        <div className="flex items-center gap-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-lime/70" />
          <span className="ml-xs text-text-muted text-xs font-body">
            StarEleven Hub — Dashboard
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-wide text-text-muted border border-border-subtle rounded-full px-2 py-0.5">
          Sample preview
        </span>
      </div>

      <div className="p-lg space-y-md">
        {/* stat row */}
        <div className="grid grid-cols-3 gap-sm">
          {[
            { value: "128", label: "Active Agents" },
            { value: "3.2K", label: "Tasks Today" },
            { value: "99.9%", label: "Uptime" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 rounded-md px-sm py-sm">
              <p className="font-heading font-extrabold text-lime text-lg leading-none">
                {stat.value}
              </p>
              <p className="text-text-muted text-[11px] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* mini bar chart */}
        <div className="flex items-end gap-1.5 h-16 bg-white/5 rounded-md px-sm pt-sm pb-2">
          {bars.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm bg-lime/60 ${i === bars.length - 1 ? "animate-pulse" : ""}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        {/* automations list */}
        <div className="space-y-1.5">
          {automations.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between bg-white/5 rounded-md px-sm py-xs"
            >
              <div className="flex items-center gap-sm">
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.status === "Active" ? "bg-lime animate-pulse-dot" : "bg-text-muted"
                  }`}
                />
                <span className="text-sm text-text-secondary">{item.label}</span>
              </div>
              <span
                className={`text-xs ${item.status === "Active" ? "text-lime" : "text-text-muted"}`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <p className="text-text-muted text-[11px] text-center pt-xs">
          Illustrative preview — not live data. StarEleven Hub is in development.
        </p>
      </div>
    </div>
  );
}