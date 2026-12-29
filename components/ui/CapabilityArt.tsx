import type { CapabilityIcon } from "@/data/portfolio";

/**
 * Original vector illustrations for the six capability cards.
 * Accent colour comes from the --cap-tone custom property on the card.
 */
export default function CapabilityArt({ name }: { name: CapabilityIcon }) {
  const common = {
    viewBox: "0 0 320 190",
    className: "absolute inset-0 h-full w-full p-4 sm:p-5",
    fill: "none",
    "aria-hidden": true,
    focusable: "false" as const,
  };

  const tone = "var(--cap-tone)";
  const line = "rgba(245,247,250,0.24)";
  const faint = "rgba(245,247,250,0.12)";

  switch (name) {
    case "support":
      return (
        <svg {...common}>
          <circle cx="160" cy="94" r="66" stroke={faint} />
          <circle
            cx="160"
            cy="94"
            r="48"
            stroke={faint}
            strokeDasharray="3 7"
          />
          <circle cx="160" cy="94" r="30" stroke={tone} strokeOpacity="0.28" />
          <path
            d="M160 40v14M160 134v14M110 94h14M196 94h14"
            stroke={line}
            strokeLinecap="round"
          />

          <rect
            x="104"
            y="58"
            width="112"
            height="70"
            rx="9"
            fill="rgba(8,9,12,0.72)"
            stroke="rgba(245,247,250,0.36)"
            strokeWidth="1.4"
          />
          <path d="M104 72h112" stroke={faint} />
          <circle cx="113" cy="65" r="1.6" fill={tone} />
          <circle cx="119" cy="65" r="1.6" fill="rgba(245,247,250,0.3)" />
          <circle cx="125" cy="65" r="1.6" fill="rgba(245,247,250,0.3)" />

          <path
            d="M116 100h20l8-16 11 32 9-22 7 6h33"
            stroke={tone}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="cap-anim cap-scan"
          />
          <circle
            cx="160"
            cy="94"
            r="8"
            stroke={tone}
            strokeWidth="1.5"
            className="cap-anim cap-pulse"
          />

          <path
            d="M160 128v14M132 145h56"
            stroke="rgba(245,247,250,0.4)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          <g>
            <rect
              x="22"
              y="32"
              width="74"
              height="28"
              rx="9"
              fill="#0d1016"
              stroke={faint}
            />
            <circle cx="37" cy="46" r="5" stroke={tone} strokeWidth="1.4" />
            <path
              d="m34.5 46 1.8 1.8 3.2-3.4"
              stroke={tone}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M49 43h32M49 49h20"
              stroke="rgba(245,247,250,0.28)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          <g>
            <rect
              x="222"
              y="26"
              width="76"
              height="28"
              rx="9"
              fill="#0d1016"
              stroke={faint}
            />
            <circle cx="237" cy="40" r="4" fill={tone} />
            <path
              d="M248 37h36M248 43h22"
              stroke="rgba(245,247,250,0.28)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          <g>
            <rect
              x="28"
              y="132"
              width="66"
              height="26"
              rx="8"
              fill="#0d1016"
              stroke={faint}
            />
            <path
              d="M40 141h12M40 147h28"
              stroke="rgba(245,247,250,0.28)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="80" cy="145" r="2" fill={tone} />
          </g>
        </svg>
      );

    case "identity":
      return (
        <svg {...common}>
          <g stroke={faint} strokeWidth="1.2">
            <path d="M90 62h34l32 30M230 62h-34l-32 30M90 132h34l32-30M230 132h-34l-32-30" />
          </g>
          <g
            stroke={tone}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeDasharray="4 7"
            className="cap-anim cap-dash"
          >
            <path d="M96 70 144 96M130 70l14 26M224 70l-48 26M190 70l-14 26M96 124l48-28M130 124l14-26M224 124l-48-28M190 124l-14-26" />
          </g>

          {/* Central key */}
          <rect
            x="144"
            y="72"
            width="32"
            height="32"
            rx="9"
            transform="rotate(45 160 88)"
            fill="#0d1016"
            stroke={tone}
            strokeWidth="1.6"
          />
          <circle cx="156" cy="88" r="4.2" stroke={tone} strokeWidth="1.6" />
          <path
            d="M160 88h11v4M167 88v3"
            stroke={tone}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* M365 tile */}
          <g>
            <rect
              x="26"
              y="32"
              width="76"
              height="44"
              rx="11"
              fill="#0d1016"
              stroke={line}
              strokeWidth="1.3"
            />
            <rect x="38" y="43" width="9" height="9" rx="2" fill={tone} />
            <rect x="50" y="43" width="9" height="9" rx="2" fill="rgba(245,247,250,0.4)" />
            <rect x="38" y="55" width="9" height="9" rx="2" fill="rgba(245,247,250,0.25)" />
            <rect x="50" y="55" width="9" height="9" rx="2" fill="var(--cyan)" />
            <path
              d="M68 48h23M68 55h16M68 62h20"
              stroke="rgba(245,247,250,0.3)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Identity card */}
          <g>
            <rect
              x="218"
              y="32"
              width="76"
              height="44"
              rx="11"
              fill="#0d1016"
              stroke={line}
              strokeWidth="1.3"
            />
            <circle cx="238" cy="54" r="7" stroke={tone} strokeWidth="1.4" />
            <path
              d="M231 66c1.5-4 4-6 7-6s5.5 2 7 6"
              stroke={tone}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M253 48h28M253 55h20M253 62h24"
              stroke="rgba(245,247,250,0.3)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Directory tree tile */}
          <g>
            <rect
              x="26"
              y="118"
              width="76"
              height="44"
              rx="11"
              fill="#0d1016"
              stroke={line}
              strokeWidth="1.3"
            />
            <rect x="59" y="127" width="10" height="7" rx="2" fill={tone} />
            <rect x="42" y="146" width="10" height="7" rx="2" stroke="rgba(245,247,250,0.45)" strokeWidth="1.3" />
            <rect x="76" y="146" width="10" height="7" rx="2" stroke="rgba(245,247,250,0.45)" strokeWidth="1.3" />
            <path
              d="M64 134v5M47 146v-7h34v7"
              stroke="rgba(245,247,250,0.35)"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>

          {/* Access / permissions tile */}
          <g>
            <rect
              x="218"
              y="118"
              width="76"
              height="44"
              rx="11"
              fill="#0d1016"
              stroke={line}
              strokeWidth="1.3"
            />
            <rect x="236" y="136" width="18" height="14" rx="4" stroke={tone} strokeWidth="1.4" />
            <path d="M240 136v-4a5 5 0 0 1 10 0v4" stroke={tone} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="245" cy="143" r="1.8" fill={tone} />
            <path
              d="M262 138h22M262 145h15M262 152h19"
              stroke="rgba(245,247,250,0.3)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case "cloud":
      return (
        <svg {...common}>
          <ellipse cx="160" cy="96" rx="94" ry="64" fill={tone} fillOpacity="0.04" />
          <path
            d="M118 84h84a24 24 0 0 0 4-47.7A36 36 0 0 0 138 26a28 28 0 0 0-40 25 22 22 0 0 0 20 33Z"
            fill="rgba(13,16,22,0.9)"
            stroke="rgba(245,247,250,0.4)"
            strokeWidth="1.5"
            strokeLinejoin="round"
            transform="translate(0 14)"
          />
          <path
            d="M142 72a11 11 0 0 1 10-16 16 16 0 0 1 30 3 12 12 0 0 1 4 23h-38"
            stroke={tone}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="cap-anim cap-float"
          />
          <circle cx="160" cy="52" r="8" stroke={tone} strokeWidth="1.3" strokeDasharray="3 4" className="cap-anim cap-spin" />

          <g stroke={line} strokeWidth="1.5" strokeLinecap="round">
            <path d="M160 102v26M160 128c0 14-76 8-76 30M160 128v30M160 128c0 14 76 8 76 30" />
          </g>
          <path
            d="M160 102v26M160 128c0 14-76 8-76 30M160 128v30M160 128c0 14 76 8 76 30"
            stroke={tone}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeDasharray="3 10"
            className="cap-anim cap-dash"
          />
          <circle cx="160" cy="120" r="4" fill={tone} />

          {/* On-prem node */}
          <g>
            <rect x="52" y="150" width="64" height="26" rx="8" fill="#0d1016" stroke={line} strokeWidth="1.3" />
            <rect x="62" y="159" width="10" height="8" rx="2" stroke="rgba(245,247,250,0.5)" strokeWidth="1.3" />
            <path d="M79 160h25M79 165h17" stroke="rgba(245,247,250,0.3)" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          {/* Azure node */}
          <g>
            <rect x="128" y="150" width="64" height="26" rx="8" fill="#0d1016" stroke={tone} strokeOpacity="0.65" strokeWidth="1.3" />
            <path d="m146 155-6 12 3.5 2 3-5 2 5h-4l-1 2h9l-5.5-16Z" fill={tone} />
            <path d="M160 160h21M160 165h14" stroke="rgba(245,247,250,0.3)" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          {/* Hybrid node */}
          <g>
            <rect x="204" y="150" width="64" height="26" rx="8" fill="#0d1016" stroke={line} strokeWidth="1.3" />
            <path d="M216 163a5 5 0 0 1 4-7 6 6 0 0 1 11 1 4.5 4.5 0 0 1 1 8.5h-14" stroke={tone} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M239 160h19M239 165h12" stroke="rgba(245,247,250,0.3)" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case "network":
      return (
        <svg {...common}>
          {/* Mesh */}
          <g stroke={faint} strokeWidth="1.2">
            <path d="M60 52 160 96l104-40M60 52l20 88M262 56l-20 86M80 140h164M100 58l144 82M246 62 94 134" />
          </g>
          <path
            d="M60 52 160 96l104-40"
            stroke={tone}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="4 8"
            className="cap-anim cap-dash"
          />
          <path
            d="M80 140 160 96l86 46"
            stroke={tone}
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Central router/switch hub */}
          <rect
            x="134"
            y="74"
            width="52"
            height="44"
            rx="12"
            fill="#0d1016"
            stroke={tone}
            strokeWidth="1.6"
          />
          <circle cx="146" cy="88" r="2.2" fill={tone} />
          <circle cx="146" cy="95" r="2.2" fill="rgba(245,247,250,0.35)" />
          <path d="M156 88h18M156 95h12" stroke="rgba(245,247,250,0.35)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M146 106h28" stroke="rgba(245,247,250,0.2)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M148 74V62M172 74V62" stroke={line} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="148" cy="59" r="2.2" fill={tone} />
          <circle cx="172" cy="59" r="2.2" fill="rgba(245,247,250,0.35)" />

          {/* Outer nodes */}
          {[
            { cx: 60, cy: 52, active: true },
            { cx: 160, cy: 30, active: false },
            { cx: 262, cy: 56, active: true },
            { cx: 80, cy: 140, active: false },
            { cx: 160, cy: 160, active: false },
            { cx: 244, cy: 138, active: false },
          ].map((node, index) => (
            <g key={`${node.cx}-${node.cy}`}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.active ? 13 : 11}
                fill="#0d1016"
                stroke={node.active ? tone : line}
                strokeWidth="1.4"
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.active ? 4 : 3.2}
                fill={node.active ? tone : index % 2 === 0 ? "rgba(245,247,250,0.5)" : "rgba(96,223,255,0.7)"}
                className={node.active ? "cap-anim cap-pulse" : undefined}
              />
            </g>
          ))}

          <circle cx="36" cy="100" r="3" fill={tone} fillOpacity="0.6" />
          <circle cx="284" cy="98" r="3" fill="var(--cyan)" fillOpacity="0.7" />
        </svg>
      );

    case "backup":
      return (
        <svg {...common}>
          {/* VM stack */}
          {[
            { y: 42, opacity: 0.95, accent: true },
            { y: 80, opacity: 0.72, accent: false },
            { y: 118, opacity: 0.5, accent: false },
          ].map((layer) => (
            <g key={layer.y} opacity={layer.opacity}>
              <rect
                x="42"
                y={layer.y}
                width="132"
                height="28"
                rx="9"
                fill="#0d1016"
                stroke={layer.accent ? tone : line}
                strokeWidth="1.4"
              />
              <rect
                x="52"
                y={layer.y + 8}
                width="4"
                height="12"
                rx="2"
                fill={layer.accent ? tone : "rgba(245,247,250,0.35)"}
              />
              <circle cx="68" cy={layer.y + 14} r="2.4" fill={layer.accent ? "var(--lime)" : "rgba(245,247,250,0.35)"} />
              <path
                d={`M82 ${layer.y + 10}h54M82 ${layer.y + 17}h34`}
                stroke="rgba(245,247,250,0.3)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path d={`M150 ${layer.y + 14}h12`} stroke={layer.accent ? tone : "rgba(245,247,250,0.25)"} strokeWidth="1.6" strokeLinecap="round" />
            </g>
          ))}

          {/* Link to recovery ring */}
          <path
            d="M176 94h28"
            stroke={tone}
            strokeWidth="1.6"
            strokeDasharray="4 6"
            strokeLinecap="round"
            className="cap-anim cap-dash"
          />

          {/* Recovery ring */}
          <circle cx="242" cy="94" r="44" stroke={faint} strokeDasharray="3 6" className="cap-anim cap-spin" />
          <circle cx="242" cy="94" r="31" stroke={tone} strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="242" cy="94" r="19" fill={tone} fillOpacity="0.1" stroke={tone} strokeWidth="1.4" />
          <path
            d="m235 94 5 5 9-10"
            stroke={tone}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M242 50a44 44 0 0 1 38 22"
            stroke={tone}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="m279 66 1.5 7 6.5-3"
            stroke={tone}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "hardware":
      return (
        <svg {...common}>
          {/* Board guide */}
          <rect x="18" y="14" width="284" height="162" rx="14" stroke={faint} />
          {[
            { cx: 32, cy: 28 },
            { cx: 288, cy: 28 },
            { cx: 32, cy: 162 },
            { cx: 288, cy: 162 },
          ].map((hole) => (
            <g key={`${hole.cx}-${hole.cy}`}>
              <circle cx={hole.cx} cy={hole.cy} r="5" stroke={line} strokeWidth="1.4" />
              <circle cx={hole.cx} cy={hole.cy} r="1.8" fill={line} />
            </g>
          ))}

          {/* Traces */}
          <g stroke={line} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M134 50V28H72V20" />
            <path d="M150 50V36H92" />
            <path d="M186 50V28H248V20" />
            <path d="M170 50V36H228" />
            <path d="M134 140V162H72V170" />
            <path d="M150 140V154H92" />
            <path d="M186 140V162H248V170" />
            <path d="M170 140V154H228" />
            <path d="M116 74H94V56H72" />
            <path d="M116 116H94V134H72" />
            <path d="M204 74H226V56H248" />
            <path d="M204 116H226V134H248" />
          </g>
          <g fill={tone}>
            <circle cx="72" cy="20" r="3.2" />
            <circle cx="248" cy="20" r="3.2" />
            <circle cx="72" cy="170" r="3.2" />
            <circle cx="248" cy="170" r="3.2" />
          </g>
          <g fill="none" stroke="rgba(245,247,250,0.45)" strokeWidth="1.4">
            <circle cx="72" cy="56" r="3.2" />
            <circle cx="72" cy="134" r="3.2" />
            <circle cx="248" cy="56" r="3.2" />
            <circle cx="248" cy="134" r="3.2" />
            <circle cx="92" cy="36" r="2.4" />
            <circle cx="228" cy="36" r="2.4" />
            <circle cx="92" cy="154" r="2.4" />
            <circle cx="228" cy="154" r="2.4" />
          </g>
          <path
            d="M104 95H40M216 95h64"
            stroke={tone}
            strokeWidth="1.6"
            strokeDasharray="4 7"
            strokeLinecap="round"
            className="cap-anim cap-dash"
          />

          {/* Pins */}
          <g stroke={tone} strokeWidth="2.6" strokeLinecap="round">
            {[132, 140, 148, 156, 164, 172, 180, 188].map((x) => (
              <g key={x}>
                <path d={`M${x} 50v-8`} />
                <path d={`M${x} 140v8`} />
              </g>
            ))}
            {[74, 86, 98, 110, 122].map((y) => (
              <g key={y}>
                <path d={`M116 ${y}h-8`} />
                <path d={`M204 ${y}h8`} />
              </g>
            ))}
          </g>

          {/* CPU */}
          <rect x="116" y="50" width="88" height="90" rx="13" fill="#0d1016" stroke={tone} strokeWidth="1.8" />
          <rect x="132" y="67" width="56" height="56" rx="9" stroke="rgba(245,247,250,0.28)" strokeWidth="1.4" />
          <rect x="148" y="83" width="24" height="24" rx="5" fill={tone} fillOpacity="0.16" stroke={tone} strokeWidth="1.4" />
          <circle cx="160" cy="95" r="4" fill={tone} className="cap-anim cap-pulse" />
          <path d="M132 76h8M132 114h8M180 76h8M180 114h8" stroke="rgba(245,247,250,0.3)" strokeWidth="1.6" strokeLinecap="round" />

          {/* Small components */}
          <rect x="30" y="70" width="12" height="22" rx="3" stroke={line} strokeWidth="1.4" />
          <rect x="278" y="70" width="12" height="22" rx="3" stroke={line} strokeWidth="1.4" />
          <rect x="30" y="102" width="12" height="22" rx="3" stroke={line} strokeWidth="1.4" />
          <rect x="278" y="102" width="12" height="22" rx="3" stroke={line} strokeWidth="1.4" />
        </svg>
      );

    default:
      return null;
  }
}
