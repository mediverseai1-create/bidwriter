export type Page = { section: string; slug: string; title: string; blurb: string; points: [string, string][] };
export const menus: Record<string, { label: string; href: string }[]> = {
  Platform: [
    { label: "AI Drafting Engine", href: "/platform/ai-drafting" },
    { label: "RFP Analysis", href: "/platform/rfp-analysis" },
    { label: "Answer Library", href: "/platform/answer-library" },
    { label: "Security", href: "/platform/security" },
  ],
  "Use Cases": [
    { label: "RFP Responses", href: "/use-cases/rfp-responses" },
    { label: "Security Questionnaires", href: "/use-cases/security-questionnaires" },
    { label: "Due Diligence", href: "/use-cases/due-diligence" },
    { label: "Revenue Teams", href: "/use-cases/revenue-teams" },
  ],
  Company: [{ label: "About BidWriter", href: "/company/about" }, { label: "Contact", href: "/contact" }],
  Resources: [{ label: "Product Guide", href: "/resources/product-guide" }],
};
const P = (section: string, slug: string, title: string, blurb: string, points: [string, string][]): Page => ({ section, slug, title, blurb, points });
export const pages: Page[] = [
  P("platform", "ai-drafting", "The AI engine that writes your first response", "BidWriter analyzes each question, retrieves your team's approved evidence and drafts an answer with a confidence rating, so experts spend their hours on judgment instead of retyping.", [["Grounded drafting", "Answers are built from your Answer Library, and the engine states what is missing when the evidence is thin."], ["Confidence rating", "Every draft is rated high, medium or low, so reviewers know where to look first."], ["Instant redrafts", "Add evidence to the library and redraft any answer in one step."], ["Saved with the project", "Each draft is stored against its question, ready for review and export."]]),
  P("platform", "rfp-analysis", "Turn an RFP into a response plan automatically", "Upload a PDF or text file and the AI reads the document, identifies every question the bidder must answer and builds the project list.", [["Question extraction", "The AI pulls up to 200 questions and requirements from a single document."], ["Original wording", "Questions keep the buyer's language, so nothing is lost in translation."], ["Bulk import", "Already have a list? Import it as a text or CSV file, one question per line."], ["Ready to draft", "Extracted questions go straight to the drafting engine."]]),
  P("platform", "answer-library", "The source of truth behind every answer", "Your approved answers become the evidence the AI reasons from, so each response strengthens the next one.", [["Central library", "Keep approved questions and answers in one place."], ["CSV import", "Load existing content in bulk from a two-column file."], ["Search", "Find any approved answer in seconds."], ["Full control", "Your team decides what enters the library and what leaves it."]]),
  P("platform", "security", "Built for teams that answer security reviews", "Access rules are enforced in the database, and AI credentials stay on the server.", [["Account isolation", "Row-level security limits each account to its own records."], ["Server-side AI keys", "Model credentials never reach the browser."], ["Bounded AI", "The drafting engine is instructed to use only your library content."], ["Uploads not retained", "BidWriter reads an uploaded RFP to extract questions and does not store the file."]]),
  P("use-cases", "rfp-responses", "Submit more bids without adding headcount", "Automate question extraction and first drafts so your team can pursue more revenue with the same people.", [["Analyze", "The AI reads the RFP and lists what must be answered."], ["Draft", "Each answer is generated from approved evidence."], ["Decide", "Confidence ratings direct expert review to the riskiest answers."], ["Deliver", "Export the finished response as CSV."]]),
  P("use-cases", "security-questionnaires", "Clear security reviews before they stall the deal", "Answer recurring security questions from vetted content and reserve engineering time for the genuinely new ones.", [["Reuse vetted answers", "The AI draws on security responses your team has already approved."], ["Expose gaps", "Low confidence ratings show where new evidence is required."], ["Consistent claims", "Every response starts from the same source of truth."], ["Faster turnaround", "First drafts are generated in seconds to minutes, not days."]]),
  P("use-cases", "due-diligence", "Due diligence answers your board can stand behind", "Give investor and partner questionnaires the same rigor as your largest bids.", [["Single source", "Draft from one approved library."], ["Traceable review", "Each answer stays with its question and project."], ["Clear risk signals", "Confidence ratings highlight statements that need verification."], ["Portable output", "Export answers for final formatting."]]),
  P("use-cases", "revenue-teams", "Protect pipeline from response bottlenecks", "Revenue teams get credible first drafts early, so deals keep moving while specialists focus on differentiation.", [["Early drafts", "Start review on day one instead of the night before the deadline."], ["Approved language", "Drafts reflect what your business has actually committed to."], ["Visible usage", "Track AI activity from the dashboard."], ["Scalable capacity", "Raise monthly AI volume as pipeline grows."]]),
  P("company", "about", "We are building the response engine for B2B revenue", "Every enterprise deal passes through a questionnaire. BidWriter exists to turn that bottleneck into an advantage.", [["AI at the core", "The product is designed around analysis, drafting and confidence scoring."], ["Evidence first", "Responses come from your approved content."], ["Human decisions", "Your team reviews and approves what gets submitted."], ["Focused scope", "We build for business teams that sell through formal evaluations."]]),
  P("resources", "product-guide", "From RFP to submission in four steps", "Follow this sequence to get the strongest results from the AI engine.", [["1. Load evidence", "Add approved answers in the Answer Library, or import a CSV with question and answer columns."], ["2. Create a project", "Upload the RFP as a PDF or text file, up to 4 MB, and the AI extracts its questions."], ["3. Draft and review", "Generate each answer, check its confidence rating and verify every claim before submission."], ["4. Export", "Download the completed questions and answers as CSV."]]),
];
export const limits: Record<string, number> = { free: 25, starter: 300, pro: 1000, team: 5000 };
export const paymentLinks: Record<string, string> = {
  starter: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
  pro: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
  team: process.env.NEXT_PUBLIC_STRIPE_LINK_TEAM || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
};
const core = ["AI question extraction", "AI drafting with confidence ratings", "Answer Library and CSV export"];
export const plans = [
  { name: "Free", price: "$0", note: "per month", audience: "Prove the engine on a live bid", features: ["25 AI actions per month", ...core], href: "/signup" },
  { name: "Starter", price: "$47", note: "per month", audience: "For teams with a steady bid flow", features: ["300 AI actions per month", ...core], href: "/checkout?plan=starter" },
  { name: "Pro", price: "$57", note: "per month", audience: "For growing revenue teams", features: ["1,000 AI actions per month", ...core], href: "/checkout?plan=pro" },
  { name: "Team", price: "$97", note: "per month", audience: "For high-volume response operations", features: ["5,000 AI actions per month", ...core], href: "/checkout?plan=team" },
];
