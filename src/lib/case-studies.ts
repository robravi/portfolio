/**
 * Long-form case study content, keyed by project slug.
 * Projects without an entry render the generic template from PROJECTS.
 */

export type Decision = {
  title: string;
  body: string;
  tradeoff: string;
};

export type ArchCell = {
  label: string;
  title: string;
  body: string;
  accent?: boolean;
};

export type DesignStory = {
  note: string;
  /** Screenshots under /public/work, all 16:10. */
  shots: { src: string; alt: string; label: string; caption: string; accent?: boolean }[];
  changes: { title: string; problem: string; change: string }[];
  states: { title: string; body: string }[];
};

export type CaseStudy = {
  eyebrow: string;
  headline: [string, string]; // two display lines; second is outlined
  intro: string;
  facts: { label: string; value: string; accent?: boolean }[];
  captureAlt: string;
  problem: string[];
  design?: DesignStory;
  decisions: Decision[];
  architecture: ArchCell[];
  bug?: {
    title: string;
    body: string[];
  };
  results: { value: string; label: string; accent?: boolean }[];
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "chronos-3d": {
    eyebrow: "Case study 01 · Personal project · 2026",
    headline: ["Chronos", "3D"],
    intro:
      "A watch configurator where every model is generated procedurally in the browser and priced by a server-authoritative .NET API. Built to prove I can own a product end to end: interface design, rendering, API, infra, QA.",
    facts: [
      { label: "Role", value: "Personal project, built end to end" },
      { label: "Frontend", value: "Next.js 16, React Three Fiber v9" },
      { label: "Backend", value: "ASP.NET Core, .NET 10" },
      { label: "Infra", value: "Vercel + Azure, GitHub Actions" },
      { label: "Status", value: "Live, verified end to end", accent: true },
    ],
    captureAlt:
      "Chronos atelier: Calibre One in polished steel with a fluted bezel and sunburst blue dial, configurator panel on the right showing a $7,200 total",
    problem: [
      "Product configurators normally ship megabytes of GLB models and textures per variant. For a watch with eight editions and thousands of option combinations that means either a huge download or a server rendering farm. Neither is acceptable on a free hosting tier.",
      "The constraint I set myself: zero static 3D assets, a real pricing backend, and the whole thing deployed on free tiers with a proper CI pipeline.",
    ],
    design: {
      note: "The watch had to stay the hero while seven groups of options, a running price and an order summary shared the screen.",
      shots: [
        {
          src: "/work/chronos-design-before.jpg",
          alt: "Early Chronos layout: the option panel floats in a rounded card and a close-up of the dial runs underneath the logo",
          label: "Before",
          caption: "Floating option card. The camera had to be offset so the panel didn't cover the watch.",
        },
        {
          src: "/work/chronos-3d.jpg",
          alt: "Current Chronos layout: the watch centred on its own stage, with a full-height option rail on the right and the model name across the foot",
          label: "After",
          caption: "A dedicated stage beside a fixed 400px rail. The watch is always centred and every option has a fixed home.",
          accent: true,
        },
        {
          src: "/work/chronos-design-collection.jpg",
          alt: "Chronos collection page: a grid of watch editions with names, one-line descriptions and prices",
          label: "Entry point",
          caption: "Eight curated editions, so nobody starts from a blank configurator. Each card opens the atelier with that design loaded.",
        },
        {
          src: "/work/chronos-design-order.jpg",
          alt: "Chronos order summary: every part itemised with its price, a reservation confirmation and a server-verified total",
          label: "Order summary",
          caption: "Every part itemised, with the total marked once the server has verified it.",
        },
      ],
      changes: [
        {
          title: "One stage, one rail",
          problem: "A floating panel competed with the watch, and keeping both visible needed a camera offset for each screen size.",
          change: "Split the page into a stage and a fixed rail on desktop, and a stage over a bottom sheet on mobile. The layout does the framing, so the offset was deleted.",
        },
        {
          title: "Accents that react to the dial",
          problem: "Polished steel markers and hands disappeared against the ivory dial.",
          change: "Markers and hands now switch to dark rhodium on the white dial, while rose gold keeps its warmth on any dial.",
        },
        {
          title: "A way back",
          problem: "Once someone had rotated, zoomed or focused on a part, there was no obvious route to the starting view.",
          change: "A Reset View control appears only after the camera has moved, then glides it home.",
        },
        {
          title: "Swatches that show the material",
          problem: "A flat colour dot can't tell steel from titanium, or a sunburst dial from a matte one.",
          change: "Swatches are small previews of each finish. The selected name sits beside the group label and paid options show their price difference.",
        },
      ],
      states: [
        { title: "Loading", body: "A branded veil covers only the stage. The option rail and price are already on the page while the 3D scene loads." },
        { title: "First run", body: "One hint explains rotate, zoom and inspect, with touch wording on mobile. It retires on the first interaction." },
        { title: "Verifying", body: "The price updates instantly, then the order summary moves from \"verifying\" to \"server-verified\" without the total flashing." },
        { title: "Error and success", body: "A failed reservation says so in the summary and keeps the design. A successful one shows an order number." },
        { title: "Keyboard", body: "Options are radio groups with arrow-key movement and visible focus. Escape closes the summary and returns focus to where it was." },
        { title: "Reduced motion", body: "The price count-up, entrance, idle float and settle pulse all switch off when the system asks for less motion." },
      ],
    },
    decisions: [
      {
        title: "Procedural geometry instead of model files",
        body: "Cases, bezels, dials and straps are built from parametric primitives at runtime. Every edition is a JSON record, so a new edition is data, not a modelling job.",
        tradeoff:
          "Less sculptural detail than hand-modelled assets. Won back with PBR materials, environment lighting and bloom.",
      },
      {
        title: "Pricing lives in a .NET API, not the client",
        body: "The configurator posts selected options and gets back price and catalog rules. Business logic stays server-side and I got a real cross-origin, cross-cloud integration to get right.",
        tradeoff:
          "A free-tier API cold-starts. Handled with optimistic UI and a cached catalog so the model never waits on the network.",
      },
      {
        title: "Visual QA as a script, not a checklist",
        body: "Headless Chrome drives the live app, captures each edition from fixed camera angles and runs the interaction flows. The same harness renders the collection stills, so marketing images never drift from the product.",
        tradeoff:
          "Screenshots are not unit tests. The pricing rules have xUnit coverage; the renders catch what tests can't, like material and lighting regressions.",
      },
    ],
    architecture: [
      {
        label: "Browser",
        title: "Next.js 16 app",
        body: "Collection page, atelier configurator, R3F canvas, Zustand store",
        accent: true,
      },
      {
        label: "Vercel",
        title: "Static + edge",
        body: "Build-time env for the API URL, CDN-served, zero 3D assets",
      },
      {
        label: "Azure · Central India",
        title: ".NET 10 pricing API",
        body: "App Service F1, catalog and price endpoints, CORS allow-list",
      },
      {
        label: "CI / CD",
        title: "GitHub Actions",
        body: "Path-filtered workflow deploys the API on api/** changes; web deploys on push through Vercel",
      },
      {
        label: "QA",
        title: "Puppeteer harness",
        body: "Edition stills and interaction flows from one script set; pricing validation covered by xUnit",
      },
      {
        label: "Data",
        title: "editions.json",
        body: "Eight editions as parameter records; stills rendered from the same data",
      },
    ],
    bug: {
      title: "The bug worth telling",
      body: [
        "Titanium cases produced giant white orbs at certain camera angles. The cause was high anisotropy on a curved metal: the specular lobe created HDR spikes, and the bloom pass smeared them into blobs.",
        "Fix: cap anisotropy on curved case metals and keep the bloom threshold above the specular peak. The QA harness now shoots the angles that triggered it on every run.",
      ],
    },
    results: [
      { value: "0 KB", label: "3D assets downloaded" },
      { value: "6,552", label: "Configurations" },
      { value: "8", label: "Editions, data-driven" },
      { value: "Live", label: "Vercel + Azure, verified", accent: true },
    ],
  },
};
