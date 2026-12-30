export type Story = {
  title:string; repo:string; subtitle:string; text:string; image:string; demo?:string;
};

export const projects:Story[] = [
  {title:"ProofOfWork", repo:"proof-of-work", subtitle:"React · TypeScript · Node.js", text:"Trace an AI research task step by step and check the evidence behind its answer.", image:"proof",demo:"https://redyellowbit.github.io/proof-of-work/"},
  {title:"AsliPrice",repo:"AsliPrice",subtitle:"React · TypeScript · OCR",text:"Turn shop bills into a digital ledger. Check uncertain prices before saving a purchase.",image:"asli",demo:"https://asliprice.vercel.app/"},
  {title:"Twiggy Genie",repo:"twiggy-genie",subtitle:"React · MCP · PostgreSQL",text:"Ask a food delivery assistant to find a restaurant and build a simulated order.",image:"twig",demo:"https://twiggy-genie-taupe-one.vercel.app/"},
  {title:"BloopWorld",repo:"bloopworld",subtitle:"TypeScript · Web Workers",text:"Explore a tiny island of browser tools for editing files, formatting JSON and more.",image:"bloop",demo:"https://bloopworld.pages.dev/"},
  {title:"SmartRisk Pro",repo:"SmartRisk_Pro",subtitle:"Python · scikit-learn",text:"Compare credit models and see how closely their predicted risks match observed defaults.",image:"risk"},
  {title:"Email-Triage",repo:"Email-Triage",subtitle:"FastAPI · Python · SQLite",text:"Give an agent a simulated inbox and grade its decisions on replies and suspicious mail.",image:"email"},
  {title:"Mirage",repo:"Mirage",subtitle:"WebAuthn · Express · Node.js",text:"Watch a copied session token open a decoy bank account in a passkey experiment.",image:"mirage"},
  {title:"PayVault",repo:"PayVault",subtitle:"Java · Spring Boot · PostgreSQL",text:"Follow a simulated wallet transfer through a timeout, a retry and a possible refund.",image:"vault"},
];
