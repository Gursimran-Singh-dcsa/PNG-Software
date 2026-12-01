export type Block =
  /** Each of `links` turns the first occurrence of its text into a link. */
  | { type: "p"; text: string; links?: { text: string; href: string }[] }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "code"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "img"; src: string; alt: string; caption?: string }
  | { type: "credit"; text: string; name: string; href: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "AI" | "SEO" | "Marketing" | "Web" | "Delivery";
  date: string; // ISO yyyy-mm-dd
  readMinutes: number;
  author: string;
  /** Card image and its 1200×630 PNG for social share previews: paths under /public, or full URLs. */
  cover: { src: string; alt: string; share: string };
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "instagram-style-likes-on-a-static-website",
    title: "How we added Instagram-style likes to a static website for $0",
    excerpt: "A moving company's gallery needed shared like counts, with no server and no budget. Here's how we built it with Firebase in about 170 lines, and when the approach makes sense.",
    category: "Web",
    date: "2026-12-01",
    readMinutes: 7,
    author: "PNG Software Web Team",
    cover: {
      src: "https://gursimran.in/blog/covers/instagram-style-likes-static-site-firebase.png",
      alt: "The Move Mate Relocations gallery next to an Instagram-style post page with a heart like button on a phone",
      share: "https://gursimran.in/blog/covers/instagram-style-likes-static-site-firebase.png",
    },
    body: [
      {
        type: "p",
        text: "Move Mate Relocations, a moving company in New Zealand, wanted visitors to be able to tap a heart on photos of their jobs and see how many other people had done the same. Simple enough on Instagram. Much less simple on a website that has no server, no database and no budget for either.",
        links: [{ text: "Move Mate Relocations", href: "https://movematerelocations.co.nz" }],
      },
      {
        type: "p",
        text: "This feature was built by our lead developer, Gursimran Singh, who has written up the full technical story, code and all, on his own blog. This is our summary of what we built, why, and what it means for businesses with a static website.",
        links: [
          { text: "Gursimran Singh", href: "https://gursimran.in" },
          {
            text: "written up the full technical story",
            href: "https://gursimran.in/blog/instagram-style-likes-static-site-firebase/",
          },
        ],
      },
      { type: "h2", text: "The challenge: a website with nowhere to store a number" },
      {
        type: "p",
        text: "Move Mate's site is built with Next.js and exported as plain HTML pages hosted free on GitHub Pages. That makes it fast, cheap and secure, but it also means there is no back end. A like counter that every visitor shares has to live somewhere, and a static site has no somewhere.",
      },
      {
        type: "p",
        text: "The client had sent us real photos and a short video from their moves. We turned them into an Instagram-style gallery: round story highlights for each trip, a grid of posts, a page for every post that can be shared, and a heart with a visible like count. The brief for the likes was clear:",
      },
      {
        type: "ul",
        items: [
          "Cost nothing to run.",
          "Be easy for a non-developer to check, correct or reset.",
          "Need no server that we would have to host and maintain.",
          "Feel like Instagram: instant, with a visible count and one like per person.",
        ],
      },
      {
        type: "img",
        src: "https://gursimran.in/blog/images/instagram-likes-gallery.jpg",
        alt: "The Move Mate Relocations gallery with round story highlights for each trip and a grid of job photos.",
        caption: "The gallery on movematerelocations.co.nz: story highlights per trip and a grid of real job photos.",
      },
      { type: "h2", text: "The options we weighed" },
      {
        type: "table",
        head: ["Option", "Good", "Not so good"],
        rows: [
          [
            "Firebase Firestore",
            "Free tier, no code to deploy, real access rules, counts editable in a console.",
            "Tied to Google, and the rules have to be right because the key is public.",
          ],
          [
            "Google Sheets with Apps Script",
            "Very easy for anyone to read and edit.",
            "Around a second per request, daily quotas, and no safe way to add to a count.",
          ],
          [
            "Cloudflare Worker and database",
            "Fast and flexible.",
            "Needs code deployed and maintained, which breaks the no-server rule.",
          ],
          [
            "Hosted Redis",
            "Quick to set up.",
            "Its access token would sit in the browser with little protection.",
          ],
          [
            "Free public counter services",
            "Zero setup.",
            "No control, no guarantees and no protection against abuse.",
          ],
        ],
      },
      {
        type: "p",
        text: "Firebase's Cloud Firestore won. It was the only choice that needed nothing running on our side while still letting us decide exactly what a visitor is allowed to change.",
      },
      { type: "h2", text: "How it works, in plain terms" },
      {
        type: "p",
        text: "Each photo post has a counter in Firestore, stored under the post's web address. Nothing has to be set up in advance: a counter appears the first time someone likes that post. The website talks to Firestore directly from the visitor's browser over its standard web interface, so we didn't even need Google's Firebase library. The whole like feature adds roughly 2 KB to the page.",
      },
      { type: "h3", text: "One request for all the counts" },
      {
        type: "p",
        text: "When a page loads, it asks for every counter in a single request and shares the answer with every heart on the page, so a page with ten photos still makes one call.",
      },
      { type: "h3", text: "Likes that never get lost" },
      {
        type: "p",
        text: "If two people tap the same heart at the same moment, a careless design can overwrite one of the likes. We avoid that by asking Firestore to add one on its side, rather than reading the number, adding one in the browser and writing it back. Every tap counts, however many arrive together.",
      },
      { type: "h3", text: "Instant, even on a slow connection" },
      {
        type: "p",
        text: "Tapping the heart fills it and bumps the number straight away; the update to Firestore happens quietly in the background. The browser remembers which posts you've liked, so the heart stays red when you come back, and if the network fails the page keeps working. There are no accounts and no cookies.",
      },
      {
        type: "img",
        src: "https://gursimran.in/blog/images/instagram-likes-post-mobile.jpg",
        alt: "An Instagram-style post page on a phone, with heart, comment and share icons below a job photo.",
        caption: "Each post has its own shareable page with a heart, just like a social feed.",
      },
      { type: "h2", text: "Security: the rules do the guarding" },
      {
        type: "p",
        text: "A Firebase web key is visible in the page by design. It identifies the project; it doesn't protect it. The protection comes from Firestore's security rules, which we wrote to allow exactly one thing: changing a like counter by one, up or down.",
      },
      {
        type: "ul",
        items: [
          "Anyone can read the counts.",
          "A change can only add or remove a single like, and can't touch anything else.",
          "A new counter can only start at one.",
          "Counts stay between 0 and 100,000, and nothing can be deleted.",
          "Every other part of the database is closed.",
        ],
      },
      {
        type: "p",
        text: "We didn't take the rules on trust. Gursimran tried to break them against the live database: adding five likes at once, starting a counter at minus one, sneaking in an extra field and reading other data were all refused, while real likes and unlikes from the site went through.",
      },
      {
        type: "p",
        text: "One finding is worth passing on. Restricting the key to the client's website stopped it being used with other Google services, but in our testing it did not stop requests to Firestore from elsewhere. The lesson: restrict the key anyway, but treat the security rules as the real lock.",
      },
      { type: "h2", text: "What it cost, and the limits" },
      {
        type: "p",
        text: "Nothing. Firebase's free Spark plan needs no billing account, and there is still no server to pay for. Each page view reads one record per liked post, so a busy gallery could eventually outgrow the free daily allowance. There are known fixes when that day comes, such as keeping all the counts in a single record.",
      },
      {
        type: "p",
        text: "It's important to be honest about what a free, anonymous counter can't do:",
      },
      {
        type: "ul",
        items: [
          "The one-like-per-person rule lives in the visitor's browser. A private window, another device or a script can add more likes.",
          "There's no rate limiting or bot protection yet, so counts could be pushed up, or down to zero.",
          "Counts load just after the page appears and aren't part of the page's HTML, so they don't help search rankings.",
          "Visitors' browsers contact Google directly, so Move Mate's privacy policy now explains what that involves.",
        ],
      },
      { type: "h2", text: "When this approach makes sense" },
      {
        type: "p",
        text: "For a small business gallery, likes are social proof rather than a vote, and nobody gains much from faking them. The trade-off is clearly worth it: zero cost, zero maintenance, and the worst case is an inflated heart count.",
      },
      {
        type: "p",
        text: "It's the wrong tool if likes decide money, rankings or votes, if one person really must mean one like (that needs proper sign-in), or if you expect hostile traffic. In those cases we'd add Firebase App Check, a rate-limiting layer or user accounts first.",
      },
      {
        type: "quote",
        text: "On a static site, the question isn't how to run a server. It's what the smallest safe place is to keep a number.",
      },
      { type: "h2", text: "Want something like this on your site?" },
      {
        type: "p",
        text: "Static websites are fast, cheap and secure, and with the right building blocks they can still have interactive features like likes, polls or counters. Talk to us about adding them to yours, or read Gursimran's full write-up for the code and every detail.",
        links: [
          { text: "Talk to us", href: "/contact/" },
          {
            text: "Gursimran's full write-up",
            href: "https://gursimran.in/blog/instagram-style-likes-static-site-firebase/",
          },
        ],
      },
    ],
  },
  {
    slug: "why-continuous-seo-matters",
    title: "Why SEO is never “done”: what happened when one client stopped",
    excerpt:
      "Move Mate Relocations paused their SEO once the leads were rolling in. Six weeks later their Google clicks had collapsed. Here is what happened, why rankings slip, and what ongoing SEO actually involves.",
    category: "SEO",
    date: "2026-11-30",
    readMinutes: 8,
    author: "PNG Software SEO Team",
    cover: { src: "/blog/move-mate-search-console-clicks.webp", alt: "Google Search Console chart showing daily clicks rising, falling after SEO stopped, and rising again", share: "/blog/og/why-continuous-seo-matters.png" },
    body: [
      {
        type: "p",
        text: "It's one of the most common conversations we have. A client's website starts ranking, the phone starts ringing, and the reasonable-sounding question comes up: \"The site's working well now, so do we still need to keep paying for SEO?\" This autumn one of our clients, Move Mate Relocations NZ (movematerelocations.co.nz), answered that question for themselves. Their Google Search Console data tells the story better than we could.",
      },
      { type: "h2", text: "The story in one chart" },
      {
        type: "p",
        text: "Move Mate Relocations is a removals company based in Te Kauwhata, Waikato, moving homes, offices and warehouses across Hamilton, Huntly, Auckland, Tauranga and intercity across New Zealand. Moving is a competitive local market: when someone searches \"movers Hamilton\" they call one of the first few names they see, so the difference between position 3 and position 13 is the difference between a booked job and silence.",
        links: [{ text: "Move Mate Relocations", href: "https://movematerelocations.co.nz" }],
      },
      {
        type: "img",
        src: "/blog/move-mate-search-console-clicks.webp",
        alt: "Google Search Console chart of daily clicks from late August to late November 2026: clicks rise while SEO is active, fall after it stops, and rise again once SEO work resumes.",
        caption: "Daily clicks from Google for movematerelocations.co.nz, August to November 2026 (Google Search Console).",
      },
      {
        type: "ul",
        items: [
          "Phase 1, rising (late August to end of September): we were actively working on the site. Daily clicks from Google climbed from a handful a day to around 60.",
          "Phase 2, declining (October to early November): the site was performing well, so the client decided they no longer needed ongoing SEO and we stopped. Clicks actually kept climbing for another week or two, peaking near 70 a day, then slid steadily downwards.",
          "The drop (early to mid November): by mid-November the site was getting fewer than 10 clicks on some days, lower than when we first started. That's when the client came back to us.",
          "Phase 3, rising again (mid November onwards): within two weeks of restarting work, daily clicks were back up to around 40 and still climbing.",
        ],
      },
      {
        type: "p",
        text: "Notice the delay in Phase 2. SEO work has momentum: pages we'd improved kept gaining ground for a while after we stopped. That's exactly why stopping felt safe at the time. By the time the decline was obvious, it had been building for weeks, and the recovery started from a lower point than where the site had been.",
      },
      {
        type: "quote",
        text: "Rankings aren't something you buy once. They're a position you hold, against competitors who are still working on theirs.",
      },
      { type: "h2", text: "Why rankings don't stay put" },
      {
        type: "p",
        text: "A website that ranks well today is ranking against today's competitors, today's search results and today's version of Google. All three keep moving.",
      },
      {
        type: "ul",
        items: [
          "Google changes constantly. Google says it made over 4,700 changes to Search in 2023, drawn from more than 700,000 experiments. Most are small, but together they reshuffle results week by week, plus several larger core updates every year.",
          "Your competitors don't stop. Every other mover in Waikato and Auckland wants the same searches. When they publish better pages, earn more reviews or fix their site speed, they move up, and someone has to move down.",
          "Content decays. Pages lose ground gradually as information goes out of date, newer pages target the same keywords, and what searchers want shifts. It happens page by page, over months, so it's easy to miss until traffic has already fallen.",
          "Local signals need feeding. For local businesses, Google says results depend on relevance, distance and prominence, and that review count and score feed into prominence. A Google Business Profile that stops getting reviews, photos and updates slowly loses out to one that does.",
          "Websites drift technically. Plugins update, pages get added, links break, images bloat and load times creep up. Small technical problems pile up quietly when nobody is checking.",
        ],
      },
      { type: "h2", text: "What continuous SEO actually involves" },
      {
        type: "p",
        text: "Ongoing SEO isn't repeating the same task every month. It's a cycle of checking what changed, fixing what slipped and building on what works. These are the techniques we use for clients like Move Mate.",
      },
      {
        type: "ul",
        items: [
          "Technical SEO: keeping every important page crawlable and indexed, the XML sitemap current, redirects and broken links fixed, and Core Web Vitals passing on mobile.",
          "Keyword and intent research: tracking the searches that bring customers (\"house movers Hamilton\", \"office relocation Auckland\") and spotting new ones as demand changes through the year.",
          "On-page optimisation: clear titles, meta descriptions, headings and internal links, so each page targets one search clearly and doesn't compete with the site's other pages.",
          "Location and service pages: a genuinely useful page for each service and area the business covers, rather than one generic page trying to rank everywhere.",
          "Fresh, helpful content: updating pages that are starting to slip, and publishing guides customers actually search for, such as moving checklists or what an intercity move costs.",
          "Local SEO: an active Google Business Profile with accurate details, regular posts and photos, a steady flow of genuine reviews with replies, and consistent business details across NZ directories.",
          "Links and mentions: earning links from local organisations, suppliers and partners, which is what Google means by prominence across the web.",
          "Structured data: schema markup that tells search engines exactly what the business is, where it operates and what it offers.",
          "Monitoring and reporting: watching Search Console every week so a drop is caught in days, not discovered six weeks later.",
        ],
      },
      { type: "h2", text: "“Can't we just do SEO when we need it?”" },
      {
        type: "p",
        text: "You can, but the Move Mate chart shows the cost. Stopping didn't hold the site at its peak; it gave back the gains and then some. Restarting meant rebuilding ground that a smaller monthly effort would have kept. It's a bit like going to the gym: stop, and you don't freeze at your best fitness, you slowly lose it, and getting it back is harder than keeping it.",
      },
      {
        type: "p",
        text: "There's also the hidden cost: every week of lower rankings is enquiries that went to a competitor instead. For a service business, a handful of lost jobs a month is usually worth far more than the SEO itself.",
      },
      { type: "h2", text: "If you're thinking about pausing SEO" },
      {
        type: "ul",
        items: [
          "Look at the trend, not this week. A site that is still climbing is often riding the momentum of earlier work.",
          "Scale back rather than stop. A lighter maintenance plan covering monitoring, technical fixes, reviews and refreshing key pages protects most of what you've built.",
          "Keep watching Search Console. If clicks or average position start sliding for more than a couple of weeks, act straight away.",
          "Ask what your competitors are doing. If they're still investing, standing still means falling behind.",
        ],
      },
      {
        type: "credit",
        text: "The SEO work for Move Mate Relocations, before and after the pause, was led by",
        name: "Gursimran Singh",
        href: "https://gursimran.in",
      },
      {
        type: "p",
        text: "Move Mate Relocations is climbing again, and this time the plan is to keep it there. If your website's traffic has stalled or started to slide, or you'd like to protect the rankings you already have, talk to us. We'll show you what your own Search Console data says before recommending anything.",
      },
    ],
  },
  {
    slug: "what-is-rag-and-why-your-business-needs-it",
    title: "What is RAG, and why does your business need it?",
    excerpt:
      "Retrieval-augmented generation lets an AI assistant answer from your own documents instead of guessing. Here is how it works, in plain English.",
    category: "AI",
    date: "2026-09-28",
    readMinutes: 6,
    author: "PNG Software AI Team",
    cover: { src: "/blog/covers/rag.svg", alt: "Illustration of documents feeding an AI answer with a citation", share: "/blog/og/what-is-rag-and-why-your-business-needs-it.png" },
    body: [
      {
        type: "p",
        text: "Large language models are impressive generalists, but they don't know your price list, your policies or last quarter's product changes. Ask them anyway and they may answer confidently — and wrongly. Retrieval-augmented generation (RAG) fixes that by giving the model the right facts at the moment it answers.",
      },
      { type: "h2", text: "How RAG works" },
      {
        type: "ul",
        items: [
          "Ingest: your PDFs, help-desk articles and web pages are split into small passages.",
          "Embed: each passage is turned into a vector — a numeric fingerprint of its meaning.",
          "Retrieve: when a user asks a question, the most relevant passages are found in a vector database.",
          "Generate: the model writes an answer using only those passages, and can cite them.",
        ],
      },
      { type: "h2", text: "Where it pays off" },
      {
        type: "p",
        text: "The quickest wins we see are customer-support assistants that work 24/7, internal knowledge search for sales and operations teams, and onboarding bots that answer the same hundred questions new hires always ask.",
      },
      {
        type: "quote",
        text: "A good RAG system doesn't just answer — it shows where the answer came from, so people can trust it.",
      },
      { type: "h2", text: "Getting started" },
      {
        type: "p",
        text: "Start small: one document set, one audience, one measurable goal such as fewer support tickets. Evaluate answers against real questions before you widen the scope. That discipline is what separates a demo from a dependable product.",
      },
    ],
  },
  {
    slug: "technical-seo-checklist-for-2026",
    title: "A practical technical-SEO checklist",
    excerpt:
      "Before you write another blog post, make sure search engines can crawl, render and understand the site you already have.",
    category: "SEO",
    date: "2026-09-12",
    readMinutes: 5,
    author: "PNG Software SEO Team",
    cover: { src: "/blog/covers/technical-seo.svg", alt: "Illustration of a website checklist under a magnifying glass", share: "/blog/og/technical-seo-checklist-for-2026.png" },
    body: [
      {
        type: "p",
        text: "Great content can't rank if search engines struggle to reach it. Technical SEO is the foundation everything else stands on — and it's usually where the fastest gains hide.",
      },
      { type: "h2", text: "The checklist" },
      {
        type: "ul",
        items: [
          "Every important page returns a 200 status and is linked from somewhere.",
          "An up-to-date XML sitemap is submitted in Search Console.",
          "Titles and meta descriptions are unique and written for people.",
          "Core Web Vitals pass on mobile: LCP, INP and CLS.",
          "Canonical tags point to the version you want indexed.",
          "Structured data describes your organisation, articles and products.",
        ],
      },
      { type: "h2", text: "Measure, then fix" },
      {
        type: "p",
        text: "Crawl the site, sort issues by how many pages they affect, and fix the template-level problems first. One fix to a shared layout can repair hundreds of pages at once.",
      },
    ],
  },
  {
    slug: "how-we-deliver-projects-on-time",
    title: "How we deliver projects on time — every time",
    excerpt:
      "On-time delivery isn't luck. It's a handful of habits we apply to every engagement, from the first call to launch day.",
    category: "Delivery",
    date: "2026-08-30",
    readMinutes: 4,
    author: "PNG Software",
    cover: { src: "/blog/covers/delivery.svg", alt: "Illustration of a project timeline with completed milestones", share: "/blog/og/how-we-deliver-projects-on-time.png" },
    body: [
      {
        type: "p",
        text: "Most late projects are late on day one: the scope was fuzzy, the risks were unspoken and nobody agreed what 'done' meant. We fix that before development starts.",
      },
      { type: "h2", text: "Our habits" },
      {
        type: "ul",
        items: [
          "A written scope with explicit 'not in this phase' items.",
          "Two-week sprints with a live demo at the end of each one.",
          "A risk list reviewed every week, not discovered at the deadline.",
          "One accountable project lead you can call directly.",
        ],
      },
      {
        type: "quote",
        text: "If something is going to slip, you hear it from us early — with options, not excuses.",
      },
    ],
  },
  {
    slug: "landing-pages-that-convert",
    title: "Seven landing-page fixes that lift conversions",
    excerpt:
      "Paid traffic is expensive. These small, testable changes help more of those visitors become leads.",
    category: "Marketing",
    date: "2026-08-14",
    readMinutes: 5,
    author: "PNG Software Marketing Team",
    cover: { src: "/blog/covers/landing.svg", alt: "Illustration of a landing page beside a rising conversion chart", share: "/blog/og/landing-pages-that-convert.png" },
    body: [
      {
        type: "p",
        text: "A landing page has one job. Every element either helps the visitor take the next step or gets in the way.",
      },
      { type: "h2", text: "What to change first" },
      {
        type: "ul",
        items: [
          "Match the headline to the ad the visitor just clicked.",
          "Put one clear call to action above the fold.",
          "Cut form fields to the minimum you truly need.",
          "Show proof — results, logos or testimonials you have permission to use.",
          "Make it load in under two and a half seconds on mobile.",
          "Remove the main navigation so attention stays on the offer.",
          "A/B test one change at a time and wait for enough data.",
        ],
      },
    ],
  },
  {
    slug: "why-nextjs-for-business-websites",
    title: "Why we build business websites with Next.js",
    excerpt:
      "Static speed, great SEO and room to grow into an application — the case for Next.js on your next website.",
    category: "Web",
    date: "2026-07-25",
    readMinutes: 4,
    author: "PNG Software Web Team",
    cover: { src: "/blog/covers/nextjs.svg", alt: "Illustration of code in a browser beside a performance gauge", share: "/blog/og/why-nextjs-for-business-websites.png" },
    body: [
      {
        type: "p",
        text: "A business website has to be fast, easy to find on Google and simple to extend. Next.js lets us ship all three without compromise.",
      },
      { type: "h2", text: "The benefits" },
      {
        type: "ul",
        items: [
          "Pages can be pre-rendered to static HTML — fast and cheap to host.",
          "Search engines receive fully rendered content.",
          "Images, fonts and scripts are optimised by default.",
          "The same codebase can grow into a full web application later.",
        ],
      },
      {
        type: "p",
        text: "This very website is a static Next.js export: no server to maintain, and it loads in a blink.",
      },
    ],
  },
  {
    slug: "building-an-ai-centre-of-excellence",
    title: "Building an AI Centre of Excellence that actually ships",
    excerpt:
      "A CoE should speed teams up, not add paperwork. Here's the lightweight model we recommend to growing companies.",
    category: "AI",
    date: "2026-07-08",
    readMinutes: 6,
    author: "PNG Software AI Team",
    cover: { src: "/blog/covers/ai-coe.svg", alt: "Illustration of a central AI hub connected to teams", share: "/blog/og/building-an-ai-centre-of-excellence.png" },
    body: [
      {
        type: "p",
        text: "Many companies now have a dozen AI experiments and no way of knowing which ones work. A Centre of Excellence brings order — if it is designed to enable rather than to gatekeep.",
      },
      { type: "h2", text: "Four responsibilities" },
      {
        type: "ul",
        items: [
          "Standards: approved models, data-handling rules and evaluation methods.",
          "Accelerators: reusable RAG pipelines, prompt libraries and UI components.",
          "Enablement: training so every team can build safely on its own.",
          "Portfolio: a shared view of what's live, what's piloting and what was stopped.",
        ],
      },
      {
        type: "quote",
        text: "Measure a CoE by how many good ideas reach production — not by how many documents it writes.",
      },
    ],
  },
];

export const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))] as const;

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
