/** Landing page copy. One module, so marketing can rewrite the page without
 *  touching a component — and so every claim is visible in one place. */

export const product = {
  name: "Cadence",
  tagline: "Release orchestration for engineering teams",
  pitch:
    "Cadence watches every change from merge to production and keeps one timeline of what is in flight, what is blocked and who is waiting. Replaces the spreadsheet, the release channel and the 20-minute standup.",
  install: "npx cadence init",
  announcement: { text: "Cadence 3.0 — environments, now with queue simulation", href: "#" },
} as const;

export const nav = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const customers = [
  "LINEARIS",
  "NORTHBOUND",
  "PALE BLUE",
  "HELIOTROPE",
  "FOUNDRY 9",
  "KITEWORKS",
  "SUNDIAL",
  "ARGO LABS",
] as const;

export type Feature = {
  id: string;
  title: string;
  body: string;
  span: "wide" | "tall" | "unit";
  visual: "timeline" | "gates" | "risk" | "queue" | "terminal" | "owners";
};

export const features: Feature[] = [
  {
    id: "timeline",
    title: "One timeline for everything in flight",
    body: "Every merge, build, migration and deploy on a single horizontal axis, across all your services. If two teams are about to collide, you see it before they do.",
    span: "wide",
    visual: "timeline",
  },
  {
    id: "gates",
    title: "Gates that are actually enforced",
    body: "Approvals, checks and freeze windows live in version control and run in CI. No one can merge past a gate by asking nicely in a channel.",
    span: "unit",
    visual: "gates",
  },
  {
    id: "risk",
    title: "Risk, scored before it ships",
    body: "Blast radius, migration reversibility, change size and recent incident history, rolled into one number you can set a policy on.",
    span: "unit",
    visual: "risk",
  },
  {
    id: "queue",
    title: "A merge queue that simulates first",
    body: "Cadence builds the queue as it would land, not as it was requested — so a conflict fails in simulation at 11:40, not in production at 16:05.",
    span: "tall",
    visual: "queue",
  },
  {
    id: "owners",
    title: "Ownership that resolves to a person",
    body: "Every service, environment and migration has an owner on call now — not a team alias that nobody reads.",
    span: "unit",
    visual: "owners",
  },
  {
    id: "cli",
    title: "Everything from the terminal",
    body: "The CLI is the product. The web console is a rendering of the same API, so anything you can click you can script.",
    span: "unit",
    visual: "terminal",
  },
];

export const steps = [
  {
    n: "01",
    title: "Connect your repositories",
    body: "One OAuth grant, read-only to start. Cadence reads your CI configuration and infers your services, environments and existing checks in about four minutes.",
  },
  {
    n: "02",
    title: "Declare the rules you already have",
    body: "The freeze window, the approval your staff engineer does by hand, the migration review. Written down as policy in a file, then enforced the same way for everyone.",
  },
  {
    n: "03",
    title: "Ship on the timeline",
    body: "Open the timeline instead of asking. Cadence queues, simulates, gates and reports — and tells the people who are waiting, without anyone chasing.",
  },
] as const;

export const metrics = [
  { value: "41%", label: "Fewer failed deploys", note: "Median across 180 teams, first 90 days" },
  { value: "6.2×", label: "More releases per week", note: "Teams moving off a manual queue" },
  { value: "18 min", label: "Saved per engineer, per day", note: "Measured, not self-reported" },
] as const;

export const testimonials = [
  {
    quote:
      "We deleted a 400-line spreadsheet, a release channel and a recurring meeting in the same week. The timeline is the only place anyone looks now.",
    name: "Dana Whitfield",
    role: "Director of Engineering, Linearis",
    stat: "320 engineers",
  },
  {
    quote:
      "The queue simulation caught a migration ordering bug that would have taken the checkout service down on a Friday. That one catch paid for the year.",
    name: "Tomás Reyner",
    role: "Staff Engineer, Foundry 9",
    stat: "1,100 deploys / week",
  },
] as const;

export type Plan = {
  id: string;
  name: string;
  monthly: number | null;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    monthly: 0,
    blurb: "For one service and one person who is tired of remembering.",
    features: [
      "1 repository, 2 environments",
      "Timeline and merge queue",
      "Community support",
      "7-day history",
    ],
    cta: "Start free",
  },
  {
    id: "team",
    name: "Team",
    monthly: 24,
    blurb: "For a team that ships several times a day and wants the gates enforced.",
    features: [
      "Unlimited repositories",
      "Policy-as-code gates and freeze windows",
      "Queue simulation and risk scoring",
      "Slack, PagerDuty, Jira",
      "90-day history and audit log",
      "Email support, 1 business day",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    monthly: null,
    blurb: "For many teams, regulated environments and auditors who ask questions.",
    features: [
      "SSO/SAML, SCIM, custom roles",
      "Self-hosted runners and private networking",
      "SOC 2 evidence export, 7-year retention",
      "Change-advisory workflows",
      "99.95% uptime SLA",
      "Named engineer and shared channel",
    ],
    cta: "Talk to us",
  },
];

export const faqs = [
  {
    q: "Does Cadence replace my CI?",
    a: "No, and it never will. Cadence orchestrates what your CI runs — ordering, gating, queueing and reporting. You keep GitHub Actions, Buildkite, CircleCI or whatever you have; Cadence calls it and reads the result.",
  },
  {
    q: "How long does setup actually take?",
    a: "The median first-timeline is 11 minutes: one OAuth grant, then Cadence infers services and environments from your CI configuration. Writing your first real gate takes a short afternoon, because deciding the rule is the slow part, not expressing it.",
  },
  {
    q: "What access do you need?",
    a: "Read-only on repositories and CI to begin, which is enough for the full timeline. Write access is requested separately, per repository, only when you turn on the merge queue — and it is scoped to the queue branch.",
  },
  {
    q: "Can we self-host?",
    a: "Runners, yes, on the Scale plan — they execute inside your network and only report status outward. The control plane is hosted. A fully air-gapped install is on the roadmap for next year, and we will say so plainly when it exists rather than before.",
  },
  {
    q: "What happens if Cadence is down?",
    a: "Your deploys keep working. Gates fail open or closed per your policy — you choose, per gate — and the CLI can execute against your CI directly while the control plane is unreachable. We publish uptime and every incident at status.cadence.dev.",
  },
  {
    q: "How is it priced?",
    a: "Per engineer who merges, per month, billed on actual activity rather than seats you provisioned. Nobody pays for a leaver, and reading the timeline is always free — the whole company can watch without a licence.",
  },
] as const;

export const footerColumns = [
  {
    heading: "Product",
    links: ["Timeline", "Merge queue", "Policy as code", "Risk scoring", "Integrations", "Changelog"],
  },
  {
    heading: "Developers",
    links: ["Documentation", "CLI reference", "API", "Self-hosted runners", "Status", "Open source"],
  },
  {
    heading: "Company",
    links: ["About", "Careers", "Blog", "Security", "Trust centre", "Contact"],
  },
] as const;
