export type Page = { section: string; slug: string; title: string; blurb: string; points: string[] };
export const menus: Record<string, { label: string; href: string }[]> = {
  Platform: [
    { label: "Response Intelligence", href: "/platform/response-intelligence" },
    { label: "Answer Library", href: "/platform/answer-library" },
    { label: "Collaboration", href: "/platform/collaboration" },
    { label: "Integrations", href: "/platform/integrations" },
    { label: "Security", href: "/platform/security" },
  ],
  "Use Cases": [
    { label: "RFP Responses", href: "/use-cases/rfp-responses" },
    { label: "Security Questionnaires", href: "/use-cases/security-questionnaires" },
    { label: "DDQs", href: "/use-cases/ddq" },
    { label: "Sales Teams", href: "/use-cases/sales-teams" },
  ],
  Customers: [{ label: "Customer Stories", href: "/customers" }],
  Company: [
    { label: "About BidWriter", href: "/company/about" },
    { label: "Careers", href: "/company/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Resources: [
    { label: "Blog", href: "/resources/blog" },
    { label: "Guides", href: "/resources/guides" },
    { label: "Help Center", href: "/resources/help-center" },
  ],
};
const P = (section: string, slug: string, title: string, blurb: string, points: string[]): Page => ({ section, slug, title, blurb, points });
export const pages: Page[] = [
  P("platform", "response-intelligence", "Drafts that sound like your best proposal writer", "Gemini-powered drafting reads the question, searches your approved answers and writes a first pass you can edit, with a confidence note on every line.", ["Drafts grounded in your own library", "Confidence rating per answer", "Tone and length controls", "Every AI draft is saved to history"]),
  P("platform", "answer-library", "One library for every approved answer", "Store, tag and search the answers your team has already signed off, so nobody rewrites the same paragraph twice.", ["Tags, owners and review dates", "Full-text search", "Duplicate detection", "Import from CSV"]),
  P("platform", "collaboration", "Bring the whole bid team into one workspace", "Assign questions, track progress and keep subject-matter experts in the loop without chasing email threads.", ["Question assignment", "Progress by owner", "Comments and review status", "Deadline tracking"]),
  P("platform", "integrations", "Connect the tools your team already uses", "Pull content from document stores and send finished answers back to your CRM and chat tools.", ["Document storage sources", "CRM sync", "Chat notifications", "CSV and Word export"]),
  P("platform", "security", "Built to pass the security review itself", "Row-level data isolation, encrypted storage and server-side AI keys keep each organization's content private.", ["Row Level Security per organization", "Server-side API keys", "Encrypted at rest", "Audit-friendly history"]),
  P("use-cases", "rfp-responses", "Respond to RFPs faster, with fewer late nights", "Upload the questionnaire, get drafts for each item and move from kickoff to submission with a clear plan.", ["Import questions", "Auto-draft from the library", "Review workflow", "Export the finished response"]),
  P("use-cases", "security-questionnaires", "Clear security questionnaires without pulling in engineering", "Reuse vetted answers for common security questions and flag only the ones that truly need an expert.", ["Reusable security answers", "Expert routing", "Evidence links", "Consistent wording"]),
  P("use-cases", "ddq", "Due diligence questionnaires, handled consistently", "Keep investor and partner DDQ answers accurate and current across every submission.", ["Version-aware answers", "Review dates", "Approvals", "Export"]),
  P("use-cases", "sales-teams", "Give sellers answers they can trust", "Let sales find approved responses instantly instead of asking the bid team.", ["Self-serve search", "Approved content only", "Usage insights", "Fewer escalations"]),
  P("company", "about", "We build for the people who write the bids", "BidWriter exists because proposal teams deserve tools as capable as the deals they chase.", ["Customer-first product decisions", "Transparent AI use", "Privacy by default", "Small, focused team"]),
  P("company", "careers", "Help us make bid work calmer", "We're a small team. Send a note through the contact page and tell us what you'd build.", ["Remote-friendly", "Product-minded engineers", "Customer support", "Design"]),
  P("resources", "blog", "Notes on winning more proposals", "Practical writing on structuring answers, running reviews and using AI responsibly.", ["Writing clear answers", "Running a kickoff", "Reviewing AI drafts", "Measuring win rate"]),
  P("resources", "guides", "Playbooks for proposal teams", "Step-by-step guides for building a library and a repeatable response process.", ["Library setup checklist", "Review roles", "Content governance", "Onboarding SMEs"]),
  P("resources", "help-center", "Help when you need it", "Answers on accounts, projects, the library, billing and AI drafting.", ["Getting started", "Managing projects", "Billing and plans", "Contact support"]),
];
export const plans = [
  { name: "Free", price: "$0", note: "For trying it out", features: ["3 projects", "25 AI drafts / month", "Answer library up to 50 items"], href: "/signup", cta: "Sign up free" },
  { name: "Starter", price: "$47", note: "per month", features: ["15 projects", "300 AI drafts / month", "Library up to 500 items", "CSV export"], href: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", cta: "Choose Starter" },
  { name: "Pro", price: "$57", note: "per month", features: ["Unlimited projects", "1,000 AI drafts / month", "Unlimited library", "Team collaboration"], href: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", cta: "Choose Pro" },
  { name: "Team", price: "$97", note: "per month", features: ["Everything in Pro", "5,000 AI drafts / month", "Priority support", "Advanced analytics"], href: process.env.NEXT_PUBLIC_STRIPE_LINK_TEAM || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", cta: "Choose Team" },
];
export const limits: Record<string, number> = { free: 25, starter: 300, pro: 1000, team: 5000 };
