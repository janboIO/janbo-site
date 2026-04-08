export interface Article {
  slug: string;
  title: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "from-idea-to-launched-app-in-48-hours",
    title: "From Idea to Launched App in 48 Hours — This Is How Vibe Coding Works",
    readTime: "7 min read",
    date: "March 2025",
    excerpt:
      "We built a working SaaS product over a weekend using nothing but natural language. Here's an honest account of what happened.",
    content: `
<p>It was a Friday evening in Oslo. We had a client brief, a vague idea, and exactly zero lines of code. By Sunday night, we had a live product with real users. I'm still not entirely sure how.</p>

<p>That's not hyperbole — that's vibe coding. And it's worth understanding what that actually means before you dismiss it or over-romanticize it.</p>

<h2>What "Vibe Coding" Actually Means</h2>

<p>The term was <a href="https://x.com/karpathy/status/1886192184808149026" target="_blank" rel="noopener noreferrer">coined by Andrej Karpathy in early 2025</a> to describe a style of software development where you don't write code so much as you direct it. You describe what you want — in plain language — and an AI system produces the implementation. You review, iterate, redirect. The code is almost beside the point.</p>

<p>This sounds simple. It isn't. The skill isn't in typing; it's in thinking. You need to know enough about how software works to describe it precisely, catch mistakes, and push back when the AI goes sideways. We've seen people with no coding background struggle because they couldn't articulate the problem. And we've seen experienced developers fly because they could describe system architecture in one paragraph and have it scaffolded in seconds.</p>

<h2>The Weekend Build</h2>

<p>Friday at 9pm: the client needed a B2B lead qualification tool. Form on one end, scored leads on the other, with email notifications and a simple admin dashboard. A month-long project by traditional estimates.</p>

<p>We opened Claude, described the data model in a single prompt, and had a working schema within minutes. Not a rough sketch — an actual Postgres schema with indexes, foreign keys, and sensible naming conventions. We described the scoring logic in plain English: "weight company size 40%, budget fit 35%, timeline urgency 25%." The function appeared, correct, tested, edge cases handled.</p>

<p>This surprised us. Not the output — we'd seen good AI code before — but the pace. We weren't writing code at all. We were making decisions. Architecture decisions, UX decisions, business logic decisions. The implementation was largely automatic.</p>

<h2>Where It Gets Hard</h2>

<p>Saturday afternoon, we hit the first real wall. The dashboard needed a real-time update when new leads came in. We described what we wanted three different ways. The AI kept giving us polling solutions when we needed WebSockets. The gap between what we said and what we meant was the problem — not the AI.</p>

<p>This is the part no one tells you about vibe coding: <strong>precision matters enormously</strong>. Vague descriptions produce vague results. "Make it update in real time" is not a specification. "Use a WebSocket connection to push new lead objects to the dashboard immediately upon insertion, without a page refresh" — that works.</p>

<p>A <a href="https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/" target="_blank" rel="noopener noreferrer">GitHub study on AI-assisted development</a> found that developers using AI coding tools completed tasks 55% faster on average. Our experience tracked with this — but only after we learned to communicate clearly. The productivity gains weren't automatic. They came from adapting how we thought about problems.</p>

<h2>Sunday: Launch</h2>

<p>By Sunday morning we had a product. Edge cases cleaned up, styling done, deployed to a Cloudflare Worker with a custom domain. The client was testing it by noon.</p>

<p>48 hours. A lead qualification SaaS, live, with real users, built by two people. The client's previous vendor had estimated six weeks.</p>

<p>We're not saying six weeks of work happened in a weekend. We're saying the gap between idea and shipped product has collapsed in a way that changes what's economically viable to build. Projects that would have required a funded team can now be explored by two people over a long weekend. That's not a marginal improvement. That's a different kind of possibility.</p>

<h2>What This Doesn't Replace</h2>

<p>Vibe coding doesn't make technical judgment irrelevant — it makes it more important. You're no longer the one writing every line, which means you need to understand what good looks like when you see it. Security, performance, scalability: the AI will miss things. Your job is to catch them.</p>

<p>What's changed is the leverage. One person who knows what they're doing now moves faster than a team used to. And that's just the beginning.</p>

<p>What would you build, if building it only took a weekend?</p>
`,
  },
  {
    slug: "what-can-you-actually-build",
    title: "What Can You Actually Build? 10 Real-World Examples",
    readTime: "6 min read",
    date: "March 2025",
    excerpt:
      "Forget the hype. Here are 10 concrete things people are actually shipping with AI-assisted development right now.",
    content: `
<p>Everyone's talking about vibe coding. Almost nobody is being specific about what that means in practice. So let's fix that.</p>

<p>Over the past year, we've tracked what people are actually building — not demos, not proof-of-concepts, but real products with real users. Here are 10 of them, with honest observations about what worked and what didn't.</p>

<h2>1. SaaS Dashboards</h2>

<p>This is where vibe coding shines brightest. Analytics interfaces, admin panels, reporting tools — anything that's essentially a data model connected to a visual layer. A solo founder in Stockholm built a competitor analysis dashboard for e-commerce brands and reached 200 paying customers in three months. Her background was in marketing, not engineering. She'd never written a React component before.</p>

<h2>2. Internal Business Tools</h2>

<p>Companies are quietly replacing their spreadsheet workflows with proper software. One logistics firm we spoke to replaced a 12-tab Excel monstrosity with a custom route optimization tool in about two weeks. It's not glamorous, but it saves them four hours a day. This is where some of the most underappreciated value is hiding.</p>

<h2>3. AI Chatbots with Custom Knowledge Bases</h2>

<p>Retrieval-augmented generation (RAG) chatbots — tools that answer questions based on your specific documents — have become genuinely accessible. A Norwegian law firm built a tool that answers client questions using their internal documentation. Not perfect, but it handles 60% of routine queries automatically. The implementation, including chunking, embeddings, and a simple UI, took five days.</p>

<h2>4. E-Commerce Sites with Unusual Requirements</h2>

<p>Generic Shopify works fine for generic stores. When requirements get specific — custom pricing logic, unusual inventory structures, bespoke configurators — vibe coding closes the gap. A manufacturer building custom furniture needed a 3D configurator with real-time pricing. That would have been a 40,000 EUR project two years ago. They built it themselves in three weeks.</p>

<h2>5. Data Visualization Tools</h2>

<p>Turning raw data into interactive charts and insights is still hard enough that most teams just use screenshots from Excel. <a href="https://observablehq.com/" target="_blank" rel="noopener noreferrer">Observable</a> and similar tools changed this somewhat, but the real shift is in building custom viz tools for specific domains. We've seen financial analysts, climate researchers, and sports teams build bespoke visualization layers on their own data with no engineering support.</p>

<h2>6. Booking and Scheduling Systems</h2>

<p>Calendly clones with extra requirements, multi-location scheduling for service businesses, complex resource allocation tools — these are built in days now. One physiotherapy clinic built a full booking system with automated reminders, insurance tracking, and a patient portal. Acuity Scheduling would have cost them 500 EUR/month. The custom build cost three days of work.</p>

<h2>7. Mobile App Prototypes</h2>

<p>Full native apps remain genuinely hard to build solo. But React Native prototypes that look and feel nearly production-ready? That's now accessible. Several founders have used vibe coding to build prototypes compelling enough to raise seed funding — then hired engineers to productionize them. The prototype-to-funding pipeline has shortened considerably.</p>

<h2>8. Automated Reporting Pipelines</h2>

<p>Connecting data sources, transforming them, and producing formatted reports on a schedule — this kind of workflow automation was always possible but tedious to build. Now it's a weekend project. Marketing agencies are building client-specific reporting tools instead of manually compiling numbers every month.</p>

<h2>9. Developer Tools and CLIs</h2>

<p>This one surprises people. Developers using AI assistance to build tooling for other developers. Custom linters, code generators, deployment scripts, testing frameworks. <a href="https://www.anthropic.com/research/claude-agents" target="_blank" rel="noopener noreferrer">Agentic workflows</a> where one AI model orchestrates others are particularly interesting here — the toolchain is becoming recursive.</p>

<h2>10. Content and Media Tools</h2>

<p>Transcription pipelines, content moderation systems, image tagging workflows, SEO analysis tools. A podcasting network built their entire post-production pipeline — transcription, chapter generation, show notes, social clips — in about two weeks. It replaced 20 hours of manual work per episode.</p>

<h2>The Pattern</h2>

<p>Looking across all of these: the common thread isn't the category — it's the specificity. The tools that get built are specific to particular problems in particular contexts. Not generic solutions that compete with established SaaS, but deeply contextual tools that solve a specific pain precisely. That's what becomes economically viable when building is cheap.</p>

<p>What specific, niche problem in your world has always been too small to justify proper software? That's where the interesting builds are happening.</p>
`,
  },
  {
    slug: "the-future-developer-prompting-is-the-new-superpower",
    title: "The Future Developer: Why Prompting Is the New Superpower",
    readTime: "8 min read",
    date: "February 2025",
    excerpt:
      "The definition of 'developer' is shifting faster than most people realize. Here's what that actually looks like.",
    content: `
<p>I had a conversation recently with a developer who'd been writing Java for fifteen years. Smart, experienced, deeply technical. He told me AI coding tools had made him feel useless for the first time in his career. I understood the feeling. I also think he's got it almost exactly backwards.</p>

<p>The shift happening in software development isn't eliminating expertise — it's changing what expertise means. That's a much more interesting thing to think about.</p>

<h2>The Old Superpower</h2>

<p>For decades, the core developer superpower was the ability to translate ideas into code. To hold the syntax of a language in your head, understand the standard library, remember the API signatures, know which algorithms fit which problems. Typing speed mattered. Memory mattered. The ability to debug by reading stack traces was a genuine competitive advantage.</p>

<p>These skills took years to build. They were genuinely hard to acquire. And they created a real barrier between people who could build software and people who couldn't.</p>

<p>That barrier is collapsing. Not because those skills became worthless, but because AI assistance has raised the floor dramatically. <a href="https://mitsloan.mit.edu/ideas-made-to-matter/how-generative-ai-can-boost-highly-skilled-workers-productivity" target="_blank" rel="noopener noreferrer">Research from MIT Sloan found that generative AI tools boosted productivity by 40% for knowledge workers</a> — with the largest gains for mid-tier performers, not the top tier. The implication: the performance gap between good and great developers narrows when both are using AI. Which means the advantages that persist are different ones.</p>

<h2>The New Superpower</h2>

<p>Here's what I've observed: the developers who get the most out of AI assistance aren't the ones who type prompts the fastest. They're the ones who can decompose problems clearly, maintain mental models of complex systems, catch errors in generated code, and make sharp architectural decisions.</p>

<p>In other words: <strong>the new superpower is the ability to think precisely and communicate precisely</strong>. Which turns out to be the old superpower of the best developers, finally uncoupled from the mechanical parts of implementation.</p>

<p>Prompting, in this framing, isn't a new skill so much as an expression of a pre-existing one. When you write a good prompt, you're doing requirements analysis. You're thinking about edge cases. You're specifying behavior precisely. These are ancient engineering skills. The interface has just changed.</p>

<h2>What Actually Changes</h2>

<p>The surface area of what one person can build expands dramatically. A solo developer with strong architectural instincts can now scope and ship a project that previously needed a team. This is genuinely new. It changes what's economically viable to build, who gets to build it, and what kinds of products appear in the world.</p>

<p>The time spent on boilerplate — the HTML scaffolding, the utility functions, the type definitions — compresses toward zero. The time spent thinking about what to build, whether it's the right thing to build, and what the edge cases are doesn't compress at all. In fact, it expands, because you can afford to spend more time there.</p>

<p>There's also an interesting shift in collaboration. The best vibe coding sessions I've seen look less like programming and more like design reviews — two people asking "what should this do?" and "what happens when this breaks?" and "is this the right abstraction?" The implementation emerges from that conversation. The AI is a fast, tireless implementer. The humans provide judgment.</p>

<h2>The Role of Experience</h2>

<p>My Java developer friend was wrong to feel useless — but not for the reasons you'd expect. His fifteen years of experience aren't less valuable because an AI can write Java now. They're more valuable, because he knows what good Java looks like. He can review AI-generated code with real pattern recognition. He knows which shortcuts become technical debt. He can push back when the AI misunderstands a performance constraint.</p>

<p>The skills that are devaluing are narrow syntax knowledge and boilerplate. The skills that are appreciating are system design, product thinking, debugging at the conceptual level, and — yes — prompting fluency.</p>

<p><a href="https://www.oreilly.com/radar/what-programming-looks-like-in-2030/" target="_blank" rel="noopener noreferrer">O'Reilly's analysis of where software development is heading</a> puts it this way: the developer of 2030 isn't someone who writes less code, it's someone who writes the right code — and delegates everything else.</p>

<h2>The Honest Limitation</h2>

<p>Prompting isn't magic. AI systems make mistakes with confidence. They'll write subtly wrong security code and present it as correct. They'll misunderstand a constraint and implement something plausible but wrong. The human in the loop needs enough technical understanding to catch these failures — which means the floor has risen, but the ceiling of required expertise hasn't dropped much.</p>

<p>What has changed is the entry point. Building something real used to require years of investment in implementation skills before you could get to the interesting problems. Now you can start with the interesting problems. That's not a small thing.</p>

<h2>A New Kind of Developer</h2>

<p>I think we're watching a new professional category emerge — one that doesn't have a clean name yet. Not a programmer in the traditional sense, but not a product manager either. Someone who thinks architecturally, communicates precisely, understands systems deeply, and ships continuously. The implementation is collaborative: human judgment, AI execution.</p>

<p>Is that a developer? A prompt engineer? An AI-native builder? The label doesn't matter much. What matters is that this person can build things that matter, quickly, by themselves or in small teams.</p>

<p>What skills do you think will matter most in five years — and which ones are you still spending time on that an AI could do for you?</p>
`,
  },
];

// Slugs with dedicated static pages (excluded from [slug] dynamic route generation)
export const STATIC_ARTICLE_SLUGS = ['clinic-booking-system'];

export const clinicBookingArticle: Article = {
  slug: 'clinic-booking-system',
  title: 'I Built a Clinic Booking System with a Single Prompt. Here\'s What Actually Happened.',
  readTime: '6 min read',
  date: 'April 2025',
  excerpt:
    'A complete Oslo clinic booking app — four-step patient flow, admin dashboard, Resend emails, SQLite database — scaffolded in one Claude Code session. Honest notes on what worked and where I had to push back.',
  content: '',
};

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getAllArticles(): Article[] {
  return [...articles, clinicBookingArticle];
}
