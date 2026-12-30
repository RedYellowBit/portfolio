export type Story = {
  title:string; repo:string; subtitle:string; text:string; image:string; demo?:string;
};

export const projects:Story[] = [
  {title:"ProofOfWork", repo:"proof-of-work", subtitle:"React · TypeScript · Node.js", text:"Turn a job description into a JavaScript prototype with runnable checks.", image:"proof",demo:"https://redyellowbit.github.io/proof-of-work/"},
  {title:"AsliPrice",repo:"AsliPrice",subtitle:"React · TypeScript · OCR",text:"Review purchases from bill photos or videos before saving them to your khata.",image:"asli",demo:"https://asliprice.vercel.app/"},
  {title:"Twiggy Genie",repo:"twiggy-genie",subtitle:"React · MCP · PostgreSQL",text:"Find dishes and place a simulated order through chat.",image:"twig",demo:"https://twiggy-genie-taupe-one.vercel.app/"},
  {title:"BloopWorld",repo:"bloopworld",subtitle:"TypeScript · Web Workers",text:"Drive a taxi between workshops to find browser tools.",image:"bloop",demo:"https://bloopworld.pages.dev/"},
  {title:"SmartRisk Pro",repo:"SmartRisk_Pro",subtitle:"Python · scikit-learn",text:"Compares credit models against a simple baseline.",image:"risk"},
  {title:"Email-Triage",repo:"Email-Triage",subtitle:"FastAPI · Python · SQLite",text:"Grades an agent's inbox decisions on simulated email.",image:"email"},
  {title:"Mirage",repo:"Mirage",subtitle:"WebAuthn · Express · Node.js",text:"Shows a decoy account when a session token is copied.",image:"mirage"},
  {title:"PayVault",repo:"PayVault",subtitle:"Java · Spring Boot · PostgreSQL",text:"Simulates wallet transfers with retries and refunds.",image:"vault"},
];
