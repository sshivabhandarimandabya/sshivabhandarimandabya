import {
  Activity,
  ArrowUpCircle,
  Boxes,
  Cable,
  Cpu,
  Globe,
  Hammer,
  Network,
  Printer,
  RefreshCw,
  Router,
  Settings2,
  Ticket,
  Wrench,
} from "lucide-react";
import type { TechIconKey } from "@/data/portfolio";

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

/**
 * Custom two-tone marks for the Microsoft ecosystem, virtualization, backup
 * and service-management tools. Generic networking and hardware skills use
 * Lucide icons. All marks are original geometric drawings, not copied logos.
 */
export default function TechIcon({ name, className = "h-7 w-7" }: TechIconProps) {
  const svgProps = {
    viewBox: "0 0 32 32",
    fill: "none",
    className,
    "aria-hidden": true,
    focusable: "false" as const,
  };

  switch (name) {
    case "tcpip":
      return <Network className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "dhcp":
      return <RefreshCw className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "dns":
      return <Globe className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "router":
      return <Router className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "switch":
      return <Cable className={className} strokeWidth={1.6} aria-hidden="true" />;

    case "m365":
      return (
        <svg {...svgProps}>
          <rect x="4.5" y="4.5" width="10" height="10" rx="2.2" fill="var(--lime)" />
          <rect x="17.5" y="4.5" width="10" height="10" rx="2.2" fill="currentColor" opacity="0.82" />
          <rect x="4.5" y="17.5" width="10" height="10" rx="2.2" fill="currentColor" opacity="0.45" />
          <rect x="17.5" y="17.5" width="10" height="10" rx="2.2" fill="var(--cyan)" />
        </svg>
      );

    case "azure":
      return (
        <svg {...svgProps}>
          <path
            d="M14.2 3.4 3.8 19.3l5.9 3.2 4.7-8.4 3.2 8.6H8.1l-1.9 3.5h17.6L14.2 3.4Z"
            fill="var(--cyan)"
          />
          <path d="m14.4 14.1-4.7 8.4-5.9-3.2 10.6-5.2Z" fill="var(--lime)" opacity="0.65" />
        </svg>
      );

    case "azuread":
      return (
        <svg {...svgProps}>
          <path
            d="M16 3 27 9.4v13.2L16 29 5 22.6V9.4L16 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="13" r="3.2" stroke="var(--lime)" strokeWidth="1.8" />
          <path
            d="M10.6 22.2c.8-2.6 2.8-4 5.4-4s4.6 1.4 5.4 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="24.5" cy="8" r="2" fill="var(--cyan)" />
        </svg>
      );

    case "activedirectory":
      return (
        <svg {...svgProps}>
          <rect x="11.5" y="3.5" width="9" height="6.5" rx="2" fill="var(--lime)" />
          <rect x="3.5" y="22" width="9.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <rect x="19" y="22" width="9.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M16 10v5.5M8.2 22v-3.2h15.6V22M16 15.5v6.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="16" cy="15.5" r="2" fill="var(--cyan)" />
        </svg>
      );

    case "intune":
      return (
        <svg {...svgProps}>
          <rect x="7.5" y="3" width="15" height="26" rx="3.6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M13.5 6.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M16 11.2 21 13v4.3c0 3.1-2.1 5.4-5 6.5-2.9-1.1-5-3.4-5-6.5V13l5-1.8Z"
            fill="var(--cyan)"
            opacity="0.2"
            stroke="var(--cyan)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="m13.7 16.5 1.6 1.6 3-3.2" stroke="var(--lime)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "teams":
      return (
        <svg {...svgProps}>
          <rect x="3" y="7" width="18" height="18" rx="4.5" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 12h9M12 12v8.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24.5" cy="9" r="3" fill="var(--lime)" />
          <circle cx="25.5" cy="19.5" r="2.4" fill="var(--cyan)" />
          <path d="M21.5 14.5c2.4 0 4 1.6 4 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case "sharepoint":
      return (
        <svg {...svgProps}>
          <circle cx="22.5" cy="9.5" r="4.2" fill="var(--cyan)" />
          <circle cx="22.5" cy="22" r="3.4" fill="var(--lime)" />
          <rect x="3.5" y="6.5" width="17" height="17" rx="4.5" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M15.2 11.6c-.6-.9-1.7-1.3-2.9-1.3-1.8 0-3.1 1-3.1 2.5 0 1.4 1 2.1 2.8 2.5 1.5.3 2 .7 2 1.4 0 .8-.8 1.2-1.8 1.2-1.2 0-2.1-.5-2.8-1.4M10.4 15.8c0-4 .4-5.5 2.7-5.5 2 0 3.2.9 3.7 2.2"
            stroke="var(--lime)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "exchange":
      return (
        <svg {...svgProps}>
          <rect x="3" y="6.5" width="26" height="19" rx="3.4" stroke="currentColor" strokeWidth="1.6" />
          <path d="m4.5 8.5 11.5 8.7L27.5 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="19" y="16" width="11" height="11" rx="3" fill="var(--cyan)" />
          <path d="M22.2 19h4.6M24.5 19v5.2M22.6 21.5h3.4" stroke="#061017" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "windowsserver":
      return (
        <svg {...svgProps}>
          <rect x="4" y="4.5" width="24" height="10" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="17.5" width="24" height="10" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="8.5" cy="9.5" r="1.5" fill="var(--lime)" />
          <circle cx="8.5" cy="22.5" r="1.5" fill="var(--cyan)" />
          <path d="M14 9.5h9M14 22.5h9M20 20.5v4M17.5 20.5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.72" />
        </svg>
      );

    case "windows10":
      return (
        <svg {...svgProps}>
          <path d="M4 6.8 14.5 5.2v10H4V6.8Z" fill="var(--cyan)" />
          <path d="M17 5v10.2h11V3.4L17 5Z" fill="currentColor" opacity="0.8" />
          <path d="M4 17h10.5v9.8L4 25.2V17Z" fill="currentColor" opacity="0.5" />
          <path d="M17 17h11v11.6L17 27v-10Z" fill="var(--lime)" />
        </svg>
      );

    case "windows11":
      return (
        <svg {...svgProps}>
          <rect x="4" y="4.5" width="11" height="11" rx="1.6" fill="var(--cyan)" />
          <rect x="17" y="4.5" width="11" height="11" rx="1.6" fill="currentColor" opacity="0.82" />
          <rect x="4" y="17.5" width="11" height="11" rx="1.6" fill="currentColor" opacity="0.48" />
          <rect x="17" y="17.5" width="11" height="11" rx="1.6" fill="var(--lime)" />
        </svg>
      );

    case "hyperv":
      return (
        <svg {...svgProps}>
          <path d="M16 3 27.3 9.5v13L16 29 4.7 22.5v-13L16 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11.3 10.8v10.4M20.7 10.8v10.4M11.3 16h9.4" stroke="var(--cyan)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="1.6" fill="var(--lime)" />
        </svg>
      );

    case "altaro":
      return (
        <svg {...svgProps}>
          <path d="M27 16a11 11 0 1 1-3.5-8.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M27 5.5v6h-6" stroke="var(--lime)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="16" cy="12.5" rx="5.2" ry="2.1" stroke="var(--cyan)" strokeWidth="1.5" />
          <path d="M10.8 12.5v7c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1v-7M10.8 16c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1" stroke="var(--cyan)" strokeWidth="1.5" />
        </svg>
      );

    case "idrive":
      return (
        <svg {...svgProps}>
          <path
            d="M9.6 20.5h12.6a5.2 5.2 0 0 0 .8-10.3 7.6 7.6 0 0 0-14.7 1.5 4.6 4.6 0 0 0 1.3 8.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M15.8 13.6v4.6M13.5 15.8l2.3-2.2 2.3 2.2" stroke="var(--lime)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="9" y="24" width="14" height="4.2" rx="1.4" fill="var(--cyan)" />
          <circle cx="19.8" cy="26.1" r="0.9" fill="#061017" />
        </svg>
      );

    case "windowsbackup":
      return (
        <svg {...svgProps}>
          <path d="M8.5 10.5A9 9 0 0 1 23 8.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M23.5 4.6v4.2h-4.2" stroke="var(--cyan)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="4" y="14" width="24" height="13" rx="3.4" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="9" cy="20.5" r="1.6" fill="var(--lime)" />
          <path d="M14 18h8M14 23h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case "o365backup":
      return (
        <svg {...svgProps}>
          <path
            d="M9.5 22h13a5.4 5.4 0 0 0 .8-10.7 7.8 7.8 0 0 0-15.1 1.6A4.8 4.8 0 0 0 9.5 22Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="m12 15.8 3 3 5.2-5.6" stroke="var(--lime)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M25 22.5v5.2M22.4 25.1h5.2" stroke="var(--cyan)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "servicenow":
      return (
        <svg {...svgProps}>
          <circle cx="16" cy="16" r="12.5" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 11.5c2.3 2 4.8 2 7.5 0s5.2-2 7.5 0M8.5 20.5c2.3-2 4.8-2 7.5 0s5.2 2 7.5 0" stroke="var(--lime)" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <text x="16" y="19.8" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="currentColor" fontFamily="var(--font-sans), sans-serif">
            now
          </text>
        </svg>
      );

    case "jira":
      return (
        <svg {...svgProps}>
          <path d="M15 3.5 22 10.5 15 17.5 8 10.5 15 3.5Z" fill="var(--cyan)" />
          <path d="M15 10.5 22 17.5 15 24.5 8 17.5 15 10.5Z" fill="var(--lime)" opacity="0.85" />
          <path d="m20.5 16 4.5 4.5-5 5H13.5l7-9.5Z" fill="currentColor" opacity="0.55" />
          <path d="M15 14.5 9.5 21l3 4.5H6.8L4 20l4.4-5.5H15Z" fill="currentColor" opacity="0.35" />
        </svg>
      );

    case "kaseya":
      return (
        <svg {...svgProps}>
          <path d="M9 4h14l5 12-5 12H9L4 16 9 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 10v12M20 10l-6.5 6L20 22" stroke="var(--cyan)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20.5" cy="16" r="1.5" fill="var(--lime)" />
        </svg>
      );

    case "osticketing":
      return <Ticket className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "rmm":
      return <Activity className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "installation":
      return <Wrench className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "assembly":
      return <Boxes className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "upgrades":
      return <ArrowUpCircle className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "configuration":
      return <Settings2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "maintenance":
      return <Hammer className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "hardwaretroubleshooting":
      return <Cpu className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "printers":
      return <Printer className={className} strokeWidth={1.6} aria-hidden="true" />;
    default:
      return <Network className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}
