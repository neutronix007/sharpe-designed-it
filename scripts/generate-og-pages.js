import { readFileSync, writeFileSync, existsSync, rmSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, "../dist");

const base = readFileSync(`${distDir}/index.html`, "utf-8");

const pages = [
  {
    file: "projects.html",
    title: "Projects | Clifford Sharpe",
    description: "Motion graphics, brand identities, and social media campaigns — a curated selection of Clifford Sharpe's design work.",
    image: "https://cliffordsharpe.com/og/projects.jpg",
    url: "https://cliffordsharpe.com/projects",
  },
  {
    file: "experience.html",
    title: "Experience | Clifford Sharpe",
    description: "My design career spanning Zeme Inc, Beda Consult, Onyin Technologies, and global freelance — delivering measurable results through motion and brand design.",
    image: "https://cliffordsharpe.com/og/experience.jpg",
    url: "https://cliffordsharpe.com/experience",
  },
  {
    file: "archive.html",
    title: "Archive | Clifford Sharpe",
    description: "Every project by Clifford Sharpe — motion graphics, brand identities, social media design, and more. Browse and filter by discipline.",
    image: "https://cliffordsharpe.com/og/projects.jpg",
    url: "https://cliffordsharpe.com/archive",
  },
  {
    file: "agency.html",
    title: "Website Design in Accra, Ghana | Sharpe Designed It",
    description: "We build business websites in Accra, Ghana. Ready in 2 days, with your own web address, a WhatsApp button and Google Maps. Message us on WhatsApp.",
    image: "https://cliffordsharpe.com/og/agency.jpg",
    url: "https://cliffordsharpe.com/agency",
  },
  {
    file: "company.html",
    title: "Company Websites | Sharpe Designed It — from GH₵3,500",
    description: "Professional websites for companies in Ghana: up to 6 pages, quote form, business email on your domain and Google setup. From GH₵3,500, ready in 7–10 days.",
    image: "https://cliffordsharpe.com/og/agency.jpg",
    url: "https://cliffordsharpe.com/company",
  },
  {
    file: "privacy.html",
    title: "Privacy Policy | Sharpe Designed It",
    description: "What information Sharpe Designed It collects when you visit the site or send a request, what we use it for, and how to ask us to delete it.",
    image: "https://cliffordsharpe.com/og/agency.jpg",
    url: "https://cliffordsharpe.com/privacy",
  },
  {
    file: "promo.html",
    title: "2-Day Website Promo | Sharpe Designed It — GH₵1,200",
    description: "Your business website in 2 days for GH₵1,200. 3 pages that work on any phone or computer, your own web address free for the first year, WhatsApp and Google Maps.",
    image: "https://cliffordsharpe.com/og/agency.jpg",
    url: "https://cliffordsharpe.com/promo",
  },
];

function swap(html, page) {
  return html
    // canonical link (the browser adds one later, but search engines read this static copy first)
    .replace("</head>", `    <link rel="canonical" href="${page.url}" />
  </head>`)
    // <title>
    .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    // og:title
    .replace(
      /<meta property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title"        content="${page.title}" />`
    )
    // og:description
    .replace(
      /<meta property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${page.description}" />`
    )
    // og:url
    .replace(
      /<meta property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url"         content="${page.url}" />`
    )
    // og:image
    .replace(
      /<meta property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image"       content="${page.image}" />`
    )
    // twitter:title
    .replace(
      /<meta name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title"        content="${page.title}" />`
    )
    // twitter:description
    .replace(
      /<meta name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${page.description}" />`
    )
    // twitter:image
    .replace(
      /<meta name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image"       content="${page.image}" />`
    )
    // meta description
    .replace(
      /<meta name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${page.description}" />`
    );
}

// ── /promo: show something on the first paint, and fetch its code in parallel ──
// Ad visitors are mostly on Ghana mobile data. Without this they stare at a black screen until the
// main script AND the promo script have downloaded one after the other. This gives them the headline
// and price straight away (React replaces it with the real page), and starts both downloads at once.
const manifestPath = `${distDir}/.vite/manifest.json`;
function promoPreloads() {
  if (!existsSync(manifestPath)) return "";
  const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
  const files = new Set();
  const walk = (key) => {
    const entry = manifest[key];
    if (!entry || files.has(entry.file)) return;
    files.add(entry.file);
    (entry.imports || []).forEach(walk);
  };
  walk("src/components/Promo.tsx");
  return [...files].map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`).join("\n    ");
}

// The Black Friday bar is time-based (src/blackFriday.ts), so the quick look decides in the browser too,
// otherwise the page would jump down when the real bar appears.
const BF_BAR = `<div id="bf-ql" style="display:none;padding:10px 16px;background:#00ff00;color:#000;text-align:center;font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase">Black Friday deal · Free bonuses if you book by 30 Nov</div>
      <script>(function(){var n=Date.now();if(n>=Date.UTC(2026,10,17)&&n<Date.UTC(2026,11,1))document.getElementById("bf-ql").style.display="block"})()</script>`;

const PROMO_QUICK_LOOK = `<div style="min-height:100vh;background:#000;color:#fff;font-family:'Space Mono',ui-monospace,monospace">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:20px;border-bottom:1px solid rgba(255,255,255,.05);font-size:11px;font-weight:700;letter-spacing:.4em"><span>SHARPE<span style="color:#00ff00">.</span>DESIGNED<span style="color:#00ff00">.</span>IT</span><span style="font-size:10px;letter-spacing:.2em;color:#00ff00;border:1px solid rgba(0,255,0,.3);padding:8px 16px;text-transform:uppercase">Request</span></div>
      ${BF_BAR}
      <div style="margin:16px 20px 0;padding:36px 20px 32px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px">
        <div style="font-size:10px;font-weight:700;letter-spacing:.5em;color:#00ff00;text-transform:uppercase">2-Day Website Promo</div>
        <h1 style="margin:0;font-family:Syncopate,'Space Grotesk',system-ui,sans-serif;font-weight:700;text-transform:uppercase;line-height:1.15;font-size:clamp(24px,7.5vw,52px);max-width:56rem">Your business website in 2 days</h1>
        <div style="font-family:'Space Grotesk',system-ui,sans-serif;font-weight:700;font-size:clamp(48px,12vw,72px);color:#00ff00">GH₵1,200</div>
        <div style="font-size:11px;letter-spacing:.25em;color:rgba(255,255,255,.4);text-transform:uppercase;margin-top:-16px">Usually <s>GH₵2,700</s></div>
      </div>
    </div>`;

function promoExtras(html) {
  return html
    .replace("</head>", `    ${promoPreloads()}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${PROMO_QUICK_LOOK}</div>`);
}

// ── Structured data: tells Google what the business is and where ──
const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Sharpe Designed It",
  description: "Web design studio in Accra, Ghana. Business websites and landing pages built in days, with WhatsApp ordering and Google setup.",
  url: "https://cliffordsharpe.com/agency",
  logo: "https://cliffordsharpe.com/logo.jpg",
  image: "https://cliffordsharpe.com/og/agency.jpg",
  telephone: "+233591974504",
  email: "info@cliffordsharpe.com",
  founder: { "@type": "Person", name: "Clifford Sharpe" },
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  areaServed: { "@type": "Country", name: "Ghana" },
  serviceType: ["Website design", "Landing page design", "Business website development"],
};
const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Clifford Sharpe",
  jobTitle: "Motion & Visual Identity Designer",
  url: "https://cliffordsharpe.com/",
  worksFor: { "@type": "Organization", name: "Sharpe Designed It" },
};
const schemaFor = {
  "index.html": PERSON_SCHEMA,
  "agency.html": BUSINESS_SCHEMA,
  "company.html": BUSINESS_SCHEMA,
  "promo.html": BUSINESS_SCHEMA,
};

// Plain text inside #root, so crawlers and link previews that don't run JavaScript still see real content.
// React replaces it as soon as the page loads. (/promo has its own richer quick look.)
const crawlerText = {
  "index.html": ["Clifford Sharpe: Motion & Visual Identity Designer", "Brand identities, motion graphics and social media design, plus websites and landing pages for businesses in Accra, Ghana."],
  "agency.html": ["Website Design in Accra, Ghana", "Sharpe Designed It builds business websites in Accra, ready in 2 days: your own web address, a WhatsApp button and Google Maps. Message us on WhatsApp 059 197 4504."],
  "company.html": ["Company Websites in Ghana", "Professional websites for companies in Ghana: up to 6 pages, quote form, business email on your domain and Google setup. From GH₵3,500."],
  "projects.html": ["Projects", "Motion graphics, brand identities and social media campaigns by Clifford Sharpe."],
  "experience.html": ["Experience", "Design career spanning Zeme Inc, Beda Consult, Onyin Technologies and global freelance work."],
  "archive.html": ["Archive", "Every project by Clifford Sharpe: motion graphics, brand identities, social media design and more."],
  "privacy.html": ["Privacy Policy", "What information Sharpe Designed It collects, what we use it for, and how to ask us to delete it."],
};
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function addSeoExtras(html, page) {
  const schema = schemaFor[page.file];
  if (schema) {
    html = html.replace("</head>", `    <script type="application/ld+json">${JSON.stringify(schema)}</script>
  </head>`);
  }
  const text = crawlerText[page.file];
  if (text && page.file !== "promo.html") {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"><main style="background:#000;color:#fff;min-height:100vh;padding:24px;font-family:system-ui,sans-serif"><h1>${esc(text[0])}</h1><p>${esc(text[1])}</p></main></div>`
    );
  }
  return html;
}

for (const page of pages) {
  let html = swap(base, page);
  html = addSeoExtras(html, page);
  if (page.file === "promo.html") html = promoExtras(html);
  writeFileSync(`${distDir}/${page.file}`, html, "utf-8");
  console.log(`✓ Generated dist/${page.file}`);
}

// The home page (dist/index.html) gets a canonical, structured data and crawler text too
{
  const homeUrl = "https://cliffordsharpe.com/";
  let home = base.replace("</head>", `    <link rel="canonical" href="${homeUrl}" />
  </head>`);
  home = addSeoExtras(home, { file: "index.html" });
  writeFileSync(`${distDir}/index.html`, home, "utf-8");
  console.log("✓ Updated dist/index.html");
}

// The build manifest is only needed here; don't publish it with the site
rmSync(`${distDir}/.vite`, { recursive: true, force: true });

console.log("OG pages generated successfully.");
