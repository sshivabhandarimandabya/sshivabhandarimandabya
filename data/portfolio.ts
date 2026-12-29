/**
 * Central content source for the portfolio.
 * Update this file to change copy, skills, experience, projects or links.
 */

export const siteConfig = {
  name: "Shiva Bhandari",
  title: "IT Support Specialist",
  titleLong: "IT Support Specialist | IT Infrastructure | Microsoft 365 | Cloud & Networking",
  location: "Melbourne, Australia",
  email: "tn.sshivabhandari@gmail.com",
  phone: "0450078214",
  phoneHref: "tel:+61450078214",
  /**
   * LinkedIn profile URL was not supplied with the brief.
   * Paste the full profile URL here (for example "https://www.linkedin.com/in/...")
   * and the contact section, footer and structured data will activate the link.
   */
  linkedinUrl: "" as string,
  tagline: "Supporting people. Solving problems. Connecting technology.",
  education: {
    degree: "Bachelor of Information Technology",
    institution: "Kent Institute, Australia",
    year: "2025",
  },
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "capabilities", label: "Capabilities" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const heroContent = {
  statusLabel: "IT SUPPORT SPECIALIST / MELBOURNE, AUSTRALIA",
  headline: ["TECHNOLOGY", "SHOULD JUST", "WORK."],
  intro:
    "I'm Shiva Bhandari. I solve technical problems, support people, and keep IT infrastructure running.",
  primaryCta: "EXPLORE MY WORK",
  secondaryCta: "LET'S CONNECT",
  domains: ["Identity", "Cloud", "Networks", "Endpoints"],
} as const;

export const aboutContent = {
  intro: [
    "I am a detail-oriented IT Support Specialist with experience providing comprehensive technical assistance and troubleshooting to end users. My expertise includes Active Directory administration, Microsoft 365 management, networking configuration, cloud environments, hardware troubleshooting, and IT infrastructure support.",
    "I enjoy solving technical problems, improving IT operations, supporting users, and working with modern technologies. I bring adaptability, strong communication, and a customer-focused approach to every technical challenge.",
  ],
  qualities: [
    "Analytical problem-solving",
    "Customer-focused technical support",
    "Adaptability",
    "Communication",
    "Collaboration",
    "Time management",
    "Leadership",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                                   Skills                                   */
/* -------------------------------------------------------------------------- */

export type SkillCategoryId =
  | "networking"
  | "microsoft"
  | "virtualization"
  | "itsm"
  | "hardware";

export const skillCategories: {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
}[] = [
  { id: "networking", label: "Networking", shortLabel: "Networking" },
  { id: "microsoft", label: "Microsoft Ecosystem", shortLabel: "Microsoft" },
  {
    id: "virtualization",
    label: "Virtualization & Backup",
    shortLabel: "Virt. & Backup",
  },
  {
    id: "itsm",
    label: "IT Service Management",
    shortLabel: "Service Mgmt",
  },
  {
    id: "hardware",
    label: "Hardware & Infrastructure",
    shortLabel: "Hardware",
  },
];

export type TechIconKey =
  | "tcpip"
  | "dhcp"
  | "dns"
  | "router"
  | "switch"
  | "m365"
  | "azure"
  | "azuread"
  | "activedirectory"
  | "intune"
  | "teams"
  | "sharepoint"
  | "exchange"
  | "windowsserver"
  | "windows10"
  | "windows11"
  | "hyperv"
  | "altaro"
  | "idrive"
  | "windowsbackup"
  | "o365backup"
  | "servicenow"
  | "jira"
  | "kaseya"
  | "osticketing"
  | "rmm"
  | "installation"
  | "assembly"
  | "upgrades"
  | "configuration"
  | "maintenance"
  | "hardwaretroubleshooting"
  | "printers";

export interface Skill {
  name: string;
  category: SkillCategoryId;
  icon: TechIconKey;
}

export const skills: Skill[] = [
  // Networking
  { name: "TCP/IP", category: "networking", icon: "tcpip" },
  { name: "DHCP", category: "networking", icon: "dhcp" },
  { name: "DNS", category: "networking", icon: "dns" },
  { name: "Routers", category: "networking", icon: "router" },
  { name: "Switches", category: "networking", icon: "switch" },

  // Microsoft ecosystem
  { name: "Microsoft 365", category: "microsoft", icon: "m365" },
  { name: "Microsoft Azure", category: "microsoft", icon: "azure" },
  { name: "Azure AD", category: "microsoft", icon: "azuread" },
  { name: "Active Directory", category: "microsoft", icon: "activedirectory" },
  { name: "Microsoft Intune", category: "microsoft", icon: "intune" },
  { name: "Microsoft Teams", category: "microsoft", icon: "teams" },
  { name: "SharePoint", category: "microsoft", icon: "sharepoint" },
  { name: "MS Exchange", category: "microsoft", icon: "exchange" },
  {
    name: "Windows Server 2022/2025",
    category: "microsoft",
    icon: "windowsserver",
  },
  { name: "Windows 10", category: "microsoft", icon: "windows10" },
  { name: "Windows 11", category: "microsoft", icon: "windows11" },

  // Virtualization & backup
  { name: "Hyper-V", category: "virtualization", icon: "hyperv" },
  { name: "Altaro", category: "virtualization", icon: "altaro" },
  { name: "IDrive", category: "virtualization", icon: "idrive" },
  {
    name: "Windows Backup",
    category: "virtualization",
    icon: "windowsbackup",
  },
  {
    name: "Office 365 Backup",
    category: "virtualization",
    icon: "o365backup",
  },

  // IT service management
  { name: "ServiceNow", category: "itsm", icon: "servicenow" },
  { name: "Jira Service Management", category: "itsm", icon: "jira" },
  { name: "Kaseya", category: "itsm", icon: "kaseya" },
  { name: "OS Ticketing", category: "itsm", icon: "osticketing" },
  { name: "RMM", category: "itsm", icon: "rmm" },

  // Hardware & infrastructure
  { name: "Installation", category: "hardware", icon: "installation" },
  { name: "Assembly", category: "hardware", icon: "assembly" },
  { name: "Upgrades", category: "hardware", icon: "upgrades" },
  { name: "Configuration", category: "hardware", icon: "configuration" },
  { name: "Maintenance", category: "hardware", icon: "maintenance" },
  {
    name: "Hardware troubleshooting",
    category: "hardware",
    icon: "hardwaretroubleshooting",
  },
  {
    name: "Printer and scanner support",
    category: "hardware",
    icon: "printers",
  },
];

/* -------------------------------------------------------------------------- */
/*                                 Experience                                 */
/* -------------------------------------------------------------------------- */

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  start: string;
  end: string;
  current: boolean;
  responsibilities: string[];
}

export const experiences: Experience[] = [
  {
    id: "ciphercore",
    role: "IT SUPPORT SPECIALIST",
    company: "CipherCore Tech, Australia",
    period: "February 2026 – Present",
    start: "Feb 2026",
    end: "Present",
    current: true,
    responsibilities: [
      "Providing technical support to end users via phone, email, and in person.",
      "Troubleshooting computer hardware and network devices.",
      "Replacing and upgrading hardware components.",
      "Creating and managing tickets in ticket-tracking software in accordance with Service Level Agreements.",
      "Configuring and troubleshooting Microsoft 365 and Active Directory accounts and permissions.",
      "Managing Microsoft Azure, Azure AD, and hybrid infrastructure environments.",
      "Onboarding users and managing security groups and access permissions.",
      "Setting up and supporting cloud accounts, Microsoft Exchange, and SharePoint.",
      "Configuring and troubleshooting printers, scanners, and multifunction devices.",
      "Monitoring backups and supporting data integrity and recovery.",
      "Supporting remote-access connectivity.",
      "Administering Hyper-V virtualization environments.",
      "Preparing network documentation and knowledge-base materials.",
    ],
  },
  {
    id: "mj-chickens",
    role: "CUSTOMER SUPPORT ASSOCIATE",
    company: "M&J Chickens, Australia",
    period: "July 2023 – November 2025",
    start: "Jul 2023",
    end: "Nov 2025",
    current: false,
    responsibilities: [
      "Supporting daily customer orders.",
      "Preparing, packing, and labelling products accurately.",
      "Checking product weight, quality, and packaging.",
      "Coordinating with team members to ensure timely dispatch.",
      "Monitoring packaging stock and arranging restocking.",
      "Reporting product issues and order discrepancies.",
      "Maintaining accurate product labelling.",
      "Following food safety, hygiene, and workplace safety standards.",
      "Maintaining an organized work area while meeting daily order targets.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                                Capabilities                                */
/* -------------------------------------------------------------------------- */

export type CapabilityIcon =
  | "support"
  | "identity"
  | "cloud"
  | "network"
  | "backup"
  | "hardware";

export interface Capability {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: CapabilityIcon;
  tone: "lime" | "cyan";
}

export const capabilities: Capability[] = [
  {
    id: "support",
    number: "01",
    title: "IT SUPPORT & TROUBLESHOOTING",
    description:
      "End-user assistance, hardware diagnosis, software troubleshooting, and ticket management.",
    icon: "support",
    tone: "lime",
  },
  {
    id: "identity",
    number: "02",
    title: "MICROSOFT 365 & ACTIVE DIRECTORY",
    description:
      "Account administration, permissions, onboarding, Microsoft 365, and directory management.",
    icon: "identity",
    tone: "cyan",
  },
  {
    id: "cloud",
    number: "03",
    title: "CLOUD & HYBRID INFRASTRUCTURE",
    description:
      "Microsoft Azure, Azure AD, cloud accounts, and hybrid infrastructure support.",
    icon: "cloud",
    tone: "lime",
  },
  {
    id: "network",
    number: "04",
    title: "NETWORKING & CONNECTIVITY",
    description:
      "TCP/IP, DHCP, DNS, routers, switches, and remote connectivity support.",
    icon: "network",
    tone: "cyan",
  },
  {
    id: "backup",
    number: "05",
    title: "VIRTUALIZATION & BACKUP",
    description:
      "Hyper-V administration, backup monitoring, and recovery support.",
    icon: "backup",
    tone: "lime",
  },
  {
    id: "hardware",
    number: "06",
    title: "HARDWARE & DEVICE MANAGEMENT",
    description:
      "Computer upgrades, configuration, printer support, scanner troubleshooting, and maintenance.",
    icon: "hardware",
    tone: "cyan",
  },
];

/* -------------------------------------------------------------------------- */
/*                           Infrastructure explorer                          */
/* -------------------------------------------------------------------------- */

export type InfraNodeId =
  | "endpoints"
  | "workstations"
  | "network"
  | "server"
  | "backup"
  | "cloud"
  | "m365";

export interface InfraNode {
  id: InfraNodeId;
  name: string;
  kicker: string;
  description: string;
  tags: string[];
  /** Diagram coordinates in a 1000 × 560 viewBox. */
  x: number;
  y: number;
  tone: "lime" | "cyan";
}

export const infraNodes: InfraNode[] = [
  {
    id: "endpoints",
    name: "End-user devices",
    kicker: "Laptops · phones · peripherals",
    description:
      "The starting point for most support requests. I help end users with laptops, phones, printers, scanners, and remote-access connectivity, then turn each fix into a clear next step.",
    tags: ["End-user support", "Printers & scanners", "Remote access"],
    x: 128,
    y: 148,
    tone: "cyan",
  },
  {
    id: "workstations",
    name: "Workstations",
    kicker: "Build · upgrade · maintain",
    description:
      "Windows 10 and Windows 11 workstations that people rely on every day. I install, assemble, upgrade, configure, and maintain desktop hardware, and troubleshoot the issues that stop work.",
    tags: ["Windows 10 & 11", "Hardware upgrades", "Maintenance"],
    x: 128,
    y: 412,
    tone: "lime",
  },
  {
    id: "network",
    name: "Router & switch",
    kicker: "The LAN core",
    description:
      "The layer that connects every device and service. I work with TCP/IP, DHCP, DNS, routers, switches, and remote-access connectivity, and prepare clear network documentation.",
    tags: ["TCP/IP", "DHCP & DNS", "Routing & switching"],
    x: 372,
    y: 280,
    tone: "lime",
  },
  {
    id: "server",
    name: "Server & Hyper-V",
    kicker: "Windows Server · virtualization",
    description:
      "Windows Server 2022/2025 and Hyper-V hosts that run directory services and virtual machines. I administer Hyper-V environments and troubleshoot server-side issues.",
    tags: ["Windows Server", "Hyper-V", "Active Directory"],
    x: 612,
    y: 128,
    tone: "cyan",
  },
  {
    id: "backup",
    name: "Backup systems",
    kicker: "Protect · monitor · recover",
    description:
      "The safety net for business data. I monitor backups, support data integrity and recovery, and work with Hyper-V, Altaro, IDrive, Windows Backup, and Microsoft 365 backup.",
    tags: ["Altaro & IDrive", "Backup monitoring", "Recovery support"],
    x: 612,
    y: 452,
    tone: "lime",
  },
  {
    id: "cloud",
    name: "Cloud infrastructure",
    kicker: "Microsoft Azure",
    description:
      "Microsoft Azure and hybrid infrastructure. I manage Azure and Azure AD environments, set up cloud accounts, and help on-premises systems work securely with cloud services.",
    tags: ["Microsoft Azure", "Azure AD", "Hybrid infrastructure"],
    x: 864,
    y: 194,
    tone: "cyan",
  },
  {
    id: "m365",
    name: "Microsoft 365",
    kicker: "Identity · mail · collaboration",
    description:
      "The collaboration and identity layer. I configure and support Microsoft 365, Exchange, SharePoint, Teams, Intune, account permissions, and user onboarding.",
    tags: ["Exchange & SharePoint", "Teams", "Intune & permissions"],
    x: 864,
    y: 430,
    tone: "lime",
  },
];

export const infraEdges: { from: InfraNodeId; to: InfraNodeId }[] = [
  { from: "endpoints", to: "network" },
  { from: "workstations", to: "network" },
  { from: "network", to: "server" },
  { from: "network", to: "cloud" },
  { from: "server", to: "backup" },
  { from: "server", to: "m365" },
  { from: "cloud", to: "m365" },
];

/* -------------------------------------------------------------------------- */
/*                            About systems visual                            */
/* -------------------------------------------------------------------------- */

export interface AboutLayer {
  id: string;
  label: string;
  title: string;
  summary: string;
  angle: number;
  tone: "lime" | "cyan";
}

export const aboutLayers: AboutLayer[] = [
  {
    id: "identity",
    label: "Identity",
    title: "Identity & access",
    summary:
      "Active Directory, Azure AD, Microsoft 365 accounts, security groups, onboarding, and permissions.",
    angle: -90,
    tone: "lime",
  },
  {
    id: "cloud",
    label: "Cloud",
    title: "Cloud & hybrid",
    summary:
      "Microsoft Azure, Azure AD, cloud accounts, and hybrid environments that connect cloud services to on-premises systems.",
    angle: -18,
    tone: "cyan",
  },
  {
    id: "network",
    label: "Network",
    title: "Network fabric",
    summary:
      "TCP/IP, DHCP, DNS, routers, switches, remote-access connectivity, and network documentation.",
    angle: 54,
    tone: "lime",
  },
  {
    id: "endpoints",
    label: "Endpoints",
    title: "End-user computing",
    summary:
      "Windows 10 and Windows 11 devices, hardware upgrades, printers, scanners, and day-to-day end-user support.",
    angle: 126,
    tone: "cyan",
  },
  {
    id: "recovery",
    label: "Recovery",
    title: "Backup & recovery",
    summary:
      "Hyper-V administration, backup monitoring, Altaro, IDrive, Windows Backup, and recovery support.",
    angle: 198,
    tone: "lime",
  },
];

/* -------------------------------------------------------------------------- */
/*                                  Projects                                  */
/* -------------------------------------------------------------------------- */

export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  /** Path to an image in /public (for example "/projects/lab.png"). */
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
  status: "Live" | "In progress" | "Concept";
  featured?: boolean;
}

/**
 * Add verified technical projects here. Each object supports a title,
 * description, technologies, preview image, GitHub URL and live demo URL.
 *
 * Example:
 * {
 *   slug: "homelab-active-directory",
 *   title: "Active Directory home lab",
 *   description: "A short, factual summary of what you built and learned.",
 *   technologies: ["Windows Server 2022", "Hyper-V", "Windows 11"],
 *   image: "/projects/ad-lab.png",
 *   githubUrl: "https://github.com/your-handle/your-repo",
 *   demoUrl: "https://your-demo.example",
 *   status: "In progress",
 * }
 */
export const projects: Project[] = [];

/**
 * The interactive infrastructure diagram is a portfolio demonstration.
 * It is labelled as a concept and is not client work or a live monitoring tool.
 */
export const portfolioConcept: Project = {
  slug: "inside-the-infrastructure",
  title: "Inside the Infrastructure",
  description:
    "An interactive concept map showing how end-user devices, network gear, servers, cloud services, and backups connect. Built as a portfolio demonstration, not client work or a live monitoring tool.",
  technologies: ["Next.js", "React", "Interactive diagram", "UI concept"],
  status: "Concept",
};
