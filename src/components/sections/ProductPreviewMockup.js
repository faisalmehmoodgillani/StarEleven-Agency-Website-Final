"use client";

export default function ProductPreviewMockup() {
  const automations = [
    { label: "WhatsApp Support Bot", status: "Active" },
    { label: "Lead Router", status: "Active" },
    { label: "Weekly Report", status: "Scheduled" },
  ];

  const bars = [40, 65, 50, 80, 60, 90, 70];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#121215] to-[#09090B] border border-zinc-800 rounded-xl shadow-[0_22px_50px_rgba(0,0,0,0.7)]">
      <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#84CC16] to-electric-yellow z-10" />

      <div className="flex items-center justify-between gap-xs px-md py-sm border-b border-zinc-800 bg-[#09090B]/90">
        <div className="flex items-center gap-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16]" />
          <span className="ml-xs text-zinc-300 text-xs font-body">
            StarEleven Hub — Dashboard
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-wide text-[#A3E635] border border-[#84CC16]/40 bg-[#84CC16]/10 rounded-full px-2 py-0.5">
          Sample preview
        </span>
      </div>

      <div className="p-lg space-y-md">
        <div className="grid grid-cols-3 gap-sm">
          {[
            { value: "128", label: "Active Agents" },
            { value: "3.2K", label: "Tasks Today" },
            { value: "99.9%", label: "Uptime" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#121215] border border-zinc-800/80 rounded-md px-sm py-sm"
            >
              <p className="font-heading font-extrabold text-[#84CC16] text-lg leading-none">
                {stat.value}
              </p>
              <p className="text-zinc-400 text-[11px] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-end gap-1.5 h-16 bg-[#121215] border border-zinc-800/80 rounded-md px-sm pt-sm pb-2">
          {bars.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm bg-[#84CC16]/70 ${
                i === bars.length - 1 ? "animate-pulse" : ""
              }`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="space-y-1.5">
          {automations.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between bg-[#121215] border border-zinc-800/80 rounded-md px-sm py-xs"
            >
              <div className="flex items-center gap-sm">
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.status === "Active"
                      ? "bg-[#84CC16] animate-pulse-dot"
                      : "bg-zinc-500"
                  }`}
                />
                <span className="text-sm text-zinc-200">{item.label}</span>
              </div>
              <span
                className={`text-xs ${
                  item.status === "Active" ? "text-[#A3E635]" : "text-zinc-400"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <p className="text-zinc-400 text-[11px] text-center pt-xs">
          Illustrative preview for layout demonstration only.
        </p>
      </div>
    </div>
  );
}