import { AlertTriangle, Check, HardHat, Send } from "lucide-react";

export type BridgePhase = "ready" | "sending" | "sent" | "saved" | "error";

const stages = {
  ready: { label: "Ready for your inquiry", icon: HardHat },
  sending: { label: "Sending your inquiry", icon: Send },
  sent: { label: "Message sent", icon: Check },
  saved: { label: "Saved to the website inbox", icon: Check },
  error: { label: "Couldn’t send", icon: AlertTriangle },
};

export function ContactBridge({ phase, attempt }: { phase: BridgePhase; attempt: number }) {
  const { label, icon: StatusIcon } = stages[phase];
  return (
    <figure className="contact-bridge" data-phase={phase}>
      <div className="bridge-drawing" data-started={attempt > 0} key={attempt}>
        <svg viewBox="0 0 560 325" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="bridge-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 H 0 V 20" fill="none" stroke="currentColor" strokeWidth="1" opacity=".17" />
            </pattern>
            <linearGradient id="bridge-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--bridge-surface)" />
              <stop offset="1" stopColor="var(--bridge-surface)" stopOpacity=".12" />
            </linearGradient>
          </defs>
          <rect x="23" y="24" width="514" height="270" rx="12" fill="url(#bridge-grid)" />
          <g className="bridge-guides" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M110 63H450M110 52V74M450 52V74M129 98V253M430 98V253M68 195H492" strokeDasharray="4 6" />
            <path d="M111 63l8 -4m-8 4 8 4m330 -4 -8 -4m8 4 -8 4" />
            <path d="M180 282c18-5 36 5 54 0s36 5 54 0 36 5 54 0 36 5 54 0M213 268c11-4 22 4 33 0s22 4 33 0 22 4 33 0 22 4 33 0" />
          </g>
          <g className="bridge-banks" fill="url(#bridge-fill)" stroke="currentColor" strokeWidth="1.6">
            <path d="M24 252h54l20-22 35 8 36 35v20H24M536 252h-54l-20-22-35 8-36 35v20h145" />
          </g>
          <g className="bridge-piers" fill="var(--bridge-surface)" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
            <path d="M143 264h55v8h-55z M362 264h55v8h-55z" />
            <path d="M163 263V116h15v147M382 263V116h15v147" />
            <path d="M157 115h27v12h-27z M376 115h27v12h-27z" />
          </g>
          <g className="bridge-cables" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path pathLength="1" d="M54 198C131 196 156 144 171 119c32 39 72 62 109 62s77-23 109-62c15 25 40 77 117 79" />
            <path pathLength="1" d="M108 184v14m28-32v32m73-42v42m36-23v23m35-17v17m35-23v23m36-42v42m73-32v32m28-14v14" />
          </g>
          <g className="bridge-deck" fill="var(--bridge-surface)" stroke="currentColor" strokeWidth="3">
            <path d="M51 197h458v13H51z" />
            <path d="M58 210h442" strokeDasharray="3 6" strokeWidth="1.3" />
          </g>
          <g className="bridge-packet">
            <rect x="71" y="159" width="34" height="25" rx="5" fill="var(--bridge-packet)" />
            <path d="m75 164 13 9 13-9" fill="none" stroke="var(--bridge-packet-outline)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
      <figcaption className="bridge-caption">
        <span className="bridge-status-mark"><StatusIcon size={19} aria-hidden="true" /></span>
        <span>{label}</span>
      </figcaption>
    </figure>
  );
}
