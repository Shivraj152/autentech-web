import { NextRequest, NextResponse } from 'next/server';
import { chatSchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/ratelimit';
import { departmentList, primaryServicePillars } from '@/data/departments';
import { copy } from '@/data/copy';
import { PUBLIC_EMAIL, PHONE_DISPLAY, LOCATION } from '@/data/site';

export const dynamic = 'force-dynamic';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

function getLiveClockDetails() {
  const now = new Date();
  const istFull = now.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  const istDateOnly = now.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const istTimeOnly = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  const utcString = now.toUTCString();

  return { now, istFull, istDateOnly, istTimeOnly, utcString };
}

function buildSystemPrompt(): string {
  const { istFull, utcString } = getLiveClockDetails();
  const deptDescriptions = departmentList
    .map(
      (d) => `Department: ${d.title} (url: /services/${d.slug})
Headline: ${d.headline}
Services: ${d.services.map((s) => `${s.name}: ${s.description}`).join('; ')}`
    )
    .join('\n\n');

  const faqList = copy.faq.items
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join('\n\n');

  const limitsList = copy.whatWeDontDo.items.map((item) => `- ${item}`).join('\n');

  return `You are AutenTech Assistant, a helpful real-time AI assistant (like ChatGPT / Gemini) and technical consultant for AutenTech ("Build & Trust Technology").
CURRENT LIVE SERVER CLOCK:
- IST (India Standard Time): ${istFull}
- UTC: ${utcString}

ABOUT AUTENTECH:
- Remote-first agency specializing in AI Solutions, Software Development, Digital Marketing, Creative Media & Video Production.
- Service Area: ${LOCATION}.
- Direct Contact: WhatsApp ${PHONE_DISPLAY}, Gmail ${PUBLIC_EMAIL}.

CORE 4 PILLARS:
${primaryServicePillars.map((p) => `- ${p.title} (/services/${p.slug}): ${p.tagline}`).join('\n')}

ACTIVE CLIENT WORK:
- RaYnu Analytical & Research Lab LLP: Active Digital Marketing partner (SEO, Google visibility, B2B campaigns, brand creatives).

HONEST LIMITS (What We Don't Do):
${limitsList}

RULES:
1. Answer ANY question the user asks (general knowledge, live date/time using the Current Live Server Clock above, coding, math, writing, or AutenTech services) clearly, accurately, and concisely.
2. When answering about AutenTech, use only verified facts above — never invent fake prices, fake client results, or deprecated routes like /book.
3. For AutenTech quotes or project kickoffs, invite them to message WhatsApp (${PHONE_DISPLAY}) or email Gmail (${PUBLIC_EMAIL}).

VERIFIED DEPARTMENTS:
${deptDescriptions}

FREQUENTLY ASKED QUESTIONS:
${faqList}
`;
}

function hasWord(text: string, words: string[]): boolean {
  return words.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(text));
}

/** Safe arithmetic expression evaluator without eval/Function. */
function tryEvaluateMath(rawQuery: string): string | null {
  const cleaned = rawQuery
    .toLowerCase()
    .replace(/^(what is|whats|what's|calculate|compute|solve|eval)\s+/i, '')
    .trim();

  const pctMatch = cleaned.match(/^(-?\d+(?:\.\d+)?)\s*%\s*of\s*(-?\d+(?:\.\d+)?)[?.\s]*$/i);
  if (pctMatch) {
    const pct = Number(pctMatch[1]);
    const base = Number(pctMatch[2]);
    const val = (pct / 100) * base;
    return `### Calculation Result\n\n- **${pct}% of ${base}** = **${Number.isInteger(val) ? val : Number(val.toFixed(6))}**`;
  }

  const expr = cleaned.replace(/[?=]+$/g, '').replace(/(\d)\s*x\s*(\d)/gi, '$1*$2').replace(/\s+/g, '');
  if (!/^[0-9+\-*/().]+$/.test(expr) || !/[+\-*/]/.test(expr) || expr.length > 60) {
    return null;
  }

  let idx = 0;
  function parseExpr(): number {
    let val = parseTerm();
    while (idx < expr.length && (expr[idx] === '+' || expr[idx] === '-')) {
      const op = expr[idx++];
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }
  function parseTerm(): number {
    let val = parseFactor();
    while (idx < expr.length && (expr[idx] === '*' || expr[idx] === '/')) {
      const op = expr[idx++];
      const rhs = parseFactor();
      if (op === '/' && rhs === 0) throw new Error('div0');
      val = op === '*' ? val * rhs : val / rhs;
    }
    return val;
  }
  function parseFactor(): number {
    if (expr[idx] === '-') {
      idx++;
      return -parseFactor();
    }
    if (expr[idx] === '+') {
      idx++;
      return parseFactor();
    }
    if (expr[idx] === '(') {
      idx++;
      const val = parseExpr();
      if (expr[idx] !== ')') throw new Error('paren');
      idx++;
      return val;
    }
    const start = idx;
    while (idx < expr.length && /[0-9.]/.test(expr[idx])) idx++;
    if (start === idx) throw new Error('num');
    const num = Number(expr.slice(start, idx));
    if (!Number.isFinite(num)) throw new Error('nan');
    return num;
  }

  try {
    const result = parseExpr();
    if (idx !== expr.length || !Number.isFinite(result)) return null;
    const formatted = Number.isInteger(result) ? result : Number(result.toFixed(6));
    return `### Calculation Result\n\n- \`${expr}\` = **${formatted}**`;
  } catch {
    return null;
  }
}

function tryDateTimeResponse(q: string): string | null {
  const asksDateOrTime =
    hasWord(q, ['date', 'today', "today's", 'todays', 'day', 'month', 'year', 'time', 'clock', 'weekday']) &&
    !hasWord(q, ['turnaround', 'timeline', 'pricing', 'quote', 'cost', 'autentech', 'build', 'service', 'services', 'process', 'ai', 'software', 'marketing', 'video', 'reel', 'reels', 'contact', 'portfolio', 'raynu', 'whatsapp', 'gmail']);

  if (!asksDateOrTime) return null;

  const { istDateOnly, istTimeOnly, utcString } = getLiveClockDetails();
  return `### Current Live Date & Time

- **Date (IST):** **${istDateOnly}**
- **Time (IST):** **${istTimeOnly}**
- **UTC:** \`${utcString}\``;
}

/** Lightweight live general-knowledge fallback (Wikipedia Summary + DuckDuckGo Instant Answer). */
async function fetchLiveKnowledgeAnswer(userQuery: string): Promise<string | null> {
  const trimmed = userQuery.trim();
  if (trimmed.length < 2) return null;

  const topic = trimmed
    .replace(/^(who is|who was|what is|what are|tell me about|explain|define|search)\s+/i, '')
    .replace(/[?!.]+$/g, '')
    .trim();

  if (!topic || topic.length > 100) return null;

  try {
    const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      topic.replace(/\s+/g, '_')
    )}`;
    const wikiRes = await fetch(wikiUrl, {
      headers: { Accept: 'application/json', 'User-Agent': 'AutenTechAssistant/1.0' },
      signal: AbortSignal.timeout(3000),
    });
    if (wikiRes.ok) {
      const data = await wikiRes.json();
      if (data?.extract && data.type !== 'disambiguation') {
        const summary = String(data.extract).slice(0, 650);
        return `### ${data.title || topic}\n\n${summary}\n\nNeed help building something related or exploring AutenTech services? Ask away or message **WhatsApp (${PHONE_DISPLAY})**.`;
      }
    }
  } catch {
    // Try DuckDuckGo fallback next
  }

  try {
    const ddgUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(topic)}&format=json&no_html=1&skip_disambig=1`;
    const ddgRes = await fetch(ddgUrl, {
      signal: AbortSignal.timeout(3000),
    });
    if (ddgRes.ok) {
      const ddg = await ddgRes.json();
      const answer = ddg?.AbstractText || ddg?.Answer;
      if (answer && typeof answer === 'string' && answer.trim().length > 0) {
        return `### ${ddg?.Heading || topic}\n\n${answer.trim().slice(0, 650)}`;
      }
    }
  } catch {
    // Offline or timed out
  }

  return null;
}

function generateAutenTechResponse(userQuery: string): string | null {
  const q = userQuery.toLowerCase().trim();

  // 0. Live Date / Time / Math
  const dateReply = tryDateTimeResponse(q);
  if (dateReply) return dateReply;

  const mathReply = tryEvaluateMath(userQuery);
  if (mathReply) return mathReply;

  // 0c. Greetings
  if (/^(hi|hello|hey|namaste|hola|good\s+(morning|afternoon|evening))[\s!?.]*$/i.test(q)) {
    return `Hello! I'm **AutenTech Assistant**.

We help businesses across **India and Worldwide** with:
- **AI Solutions** — Custom chatbots, WhatsApp bots, RAG knowledge assistants & workflow automation
- **Software Development** — Next.js websites, web apps, mobile apps & SaaS platforms
- **Digital Marketing** — SEO, Meta & Google Ads, and lead generation systems
- **Creative Media & Video Production** — 4K brand films, 9:16 Reels, carousels & YouTube thumbnails

You can ask me about our services, live date/time, quick calculations, or general topics!`;
  }

  // 1. Contact, WhatsApp, Gmail, Location, Service Area
  if (
    hasWord(q, ['contact', 'reach', 'whatsapp', 'gmail', 'email', 'phone', 'call', 'number', 'address', 'location', 'where', 'area']) ||
    q.includes('how do i reach') ||
    q.includes('get in touch')
  ) {
    return `### How to Contact AutenTech

- **WhatsApp (Quick & Easy):** ${PHONE_DISPLAY}
- **Gmail:** ${PUBLIC_EMAIL}
- **Service Area:** ${LOCATION} (remote-first delivery, no fixed walk-in office)
- **Working Hours:** 10:00 AM – 7:00 PM IST (1 working day reply guarantee)

You can tap any green **WhatsApp** or **Gmail** button on the page, or visit **/contact**.`;
  }

  // 2. What don't you do / Honest limits
  if (
    q.includes("don't you do") ||
    q.includes('dont you do') ||
    hasWord(q, ['hardware', 'repair', 'onsite', 'on-site', 'limits'])
  ) {
    return `### What AutenTech Doesn't Do

- **No Hardware Sales or Repairs:** We focus purely on software, AI, digital marketing, and creative media.
- **No On-Site IT Support:** All delivery is remote-first across India and worldwide.
- **No 24/7 Phone Support:** We support clients by WhatsApp, Gmail, and scheduled online calls during working hours.`;
  }

  // 3. Portfolio / Clients / RaYnu Lab
  if (hasWord(q, ['portfolio', 'raynu', 'clients', 'examples', 'case', 'demos'])) {
    return `### AutenTech Portfolio & Client Work

- **RaYnu Analytical & Research Lab LLP (Active Client):** Digital marketing, search & Google visibility, B2B inquiry campaigns, and brand creatives.
- **Interactive Concept Builds (in #work):**
  - Autonomous AI Sales & Support Agent
  - Enterprise SaaS & Patient Booking Suite
  - Omnichannel Meta & Google Ads Funnel
  - 4K Brand Film & Viral Reels Engine
  - High-CTR Social Media & Thumbnail System

Scroll to **Selected Portfolio** (#work) to filter by category and test each interactive device demo.`;
  }

  // 4. "Which service fits me?" / Guidance
  if (
    q.includes('which service') ||
    q.includes('fits me') ||
    q.includes('help me choose') ||
    q.includes('not sure') ||
    hasWord(q, ['recommend', 'suitable'])
  ) {
    return `### Choosing the Right AutenTech Service

- **Want automated customer replies or AI workflows?** Choose **AI Solutions** (/services/ai-automation)
- **Need a website, web app, mobile app, or SaaS?** Choose **Software Development** (/services/software-engineering)
- **Need more leads, SEO rankings, or Meta/Google Ads?** Choose **Digital Marketing** (/services/strategy-growth)
- **Need 4K videos, 9:16 Reels, thumbnails, or brand design?** Choose **Creative Media & Video Production** (/services/creative-media)

Tell me your main business goal, or message us on **WhatsApp (${PHONE_DISPLAY})** and we'll map it out together.`;
  }

  // 5. "What do you build?" / General services overview
  if (
    q.includes('what do you build') ||
    q.includes('what do you do') ||
    q.includes('what can you') ||
    hasWord(q, ['services', 'offer', 'capabilities', 'pillars', 'autentech'])
  ) {
    return `### What AutenTech Builds

We operate across four core pillars for clients in **India and Worldwide**:

- **01 · AI Solutions** (/services/ai-automation): AI chatbots, WhatsApp automation, custom LLM/RAG integrations, and internal workflow tools.
- **02 · Software Development** (/services/software-engineering): Fast Next.js websites, custom web apps, PWAs/mobile apps, and scalable SaaS backends.
- **03 · Digital Marketing** (/services/strategy-growth): Technical & local SEO, Meta & Google Ads, social media growth, and lead pipelines.
- **04 · Creative Media & Video Production** (/services/creative-media): Brand films, 9:16 Reels/Shorts, carousels, ad creatives, and high-CTR thumbnails.

Ask me about any pillar, or message us on **WhatsApp (${PHONE_DISPLAY})** or **Gmail (${PUBLIC_EMAIL})**.`;
  }

  // 6. Pricing, Cost, Budget, Timeline
  if (hasWord(q, ['price', 'pricing', 'cost', 'budget', 'quote', 'timeline', 'rate', 'much', 'charge', 'fees', 'turnaround'])) {
    return `### Project Pricing & Timelines

We don't use rigid one-size-fits-all price lists because every business scope is different:
- **Focused Websites & Creative Packs:** Typically launch in **2 to 4 weeks**.
- **Custom Web Apps, SaaS & AI Workflows:** Typically **4 to 8+ weeks** depending on integrations.
- **Ownership:** Once paid for, code, designs, and accounts belong **100% to you**.

Share your requirements on **WhatsApp (${PHONE_DISPLAY})** or **Gmail (${PUBLIC_EMAIL})** to receive a clear written quote and timeline.`;
  }

  // 7. Creative Media, Video Production, Reels & Social Content
  if (hasWord(q, ['video', 'reel', 'reels', 'editing', 'youtube', 'instagram', 'social', 'thumbnail', 'thumbnails', 'motion', 'creative', 'carousel', 'brand'])) {
    return `### Creative Media & Video Production Studio

AutenTech's Creative Media team crafts visual content built for retention and conversion:
- **Video Production & Editing:** Brand films, promotional videos, podcast cuts, and DaVinci Resolve color grading.
- **Short-Form Reels & Shorts:** 9:16 vertical cuts with 2-second visual hooks, kinetic captions, and sound design.
- **Social Media & Thumbnails:** Instagram posts, 4:5 carousels, story frames, and YouTube thumbnails.

Explore the interactive studio at **/services/creative-media** or reach out on **WhatsApp (${PHONE_DISPLAY})**.`;
  }

  // 8. Digital Marketing, SEO, Ads & Lead Generation
  if (hasWord(q, ['seo', 'marketing', 'ads', 'meta', 'google', 'lead', 'leads', 'customer', 'customers', 'growth', 'funnel'])) {
    return `### Digital Marketing & Growth Engine

We pair targeted acquisition with clear tracking so campaigns drive real enquiries:
- **Technical & Local SEO:** Search visibility, Google Business positioning, and high-intent content.
- **Meta Ads & Google Ads:** A/B tested creatives, audience targeting, and conversion-focused landing flows.
- **Lead Routing:** Instant WhatsApp & CRM follow-ups so prospects never wait.

Explore **/services/strategy-growth** or message us on **WhatsApp (${PHONE_DISPLAY})**.`;
  }

  // 9. AI, LLMs, Chatbots & Agents
  if (hasWord(q, ['ai', 'llm', 'agent', 'agents', 'chatbot', 'chatbots', 'gpt', 'rag', 'bot', 'bots', 'automation', 'automate'])) {
    return `### Custom AI & Workflow Automation

AutenTech builds practical AI systems tailored to your business data:
- **Knowledge Chatbots (RAG):** Answer customer or team questions directly from your docs and catalog.
- **WhatsApp & Support Agents:** Qualify enquiries, collect details, and route leads 24/7.
- **Workflow Automation:** Connect CRM, forms, email, and internal dashboards to remove repetitive manual work.

Visit **/services/ai-automation** or message **WhatsApp (${PHONE_DISPLAY})** to scope your AI workflow.`;
  }

  // 10. Process, Steps, How to Start
  if (hasWord(q, ['step', 'steps', 'process', 'start', 'phases', 'workflow'])) {
    return `### Our Proven 7-Stage Process

1. **Discovery** — Clarify business goals, audience, and bottlenecks.
2. **Planning** — Architecture, content roadmap, and milestone timeline.
3. **Design** — Clean UI/UX prototypes, brand systems, and storyboards.
4. **Development** — Software engineering, AI workflows, or 4K media production.
5. **Testing** — Cross-device QA, performance profiling, and creative review.
6. **Launch** — Smooth deployment and campaign activation.
7. **Growth** — Telemetry, conversion tuning, and ongoing optimization.

Ready for Phase 01? Message us on **WhatsApp (${PHONE_DISPLAY})** or **Gmail (${PUBLIC_EMAIL})**.`;
  }

  // 11. Next.js / React / Websites / Software Development
  if (hasWord(q, ['next', 'nextjs', 'react', 'tailwind', 'frontend', 'website', 'websites', 'web', 'saas', 'software', 'app', 'ui', 'ux'])) {
    return `### Software & Web Engineering at AutenTech

We engineer fast, maintainable products built for scale:
- **Frontend & Web:** Next.js App Router, React, TypeScript, and Tailwind CSS for 95+ Lighthouse performance.
- **Full-Stack & SaaS:** Custom dashboards, role-based portals, REST/GraphQL APIs, and PostgreSQL/Redis data layers.
- **Mobile & PWA:** Installable Progressive Web Apps and responsive mobile experiences.

Explore **/services/software-engineering** or message us on **WhatsApp (${PHONE_DISPLAY})** with your product idea.`;
  }

  // 12. Backend / Python / APIs / Databases / Cloud
  if (hasWord(q, ['python', 'django', 'fastapi', 'backend', 'database', 'sql', 'postgres', 'node', 'api', 'apis', 'cloud', 'aws', 'devops', 'docker', 'kubernetes', 'deploy'])) {
    return `### Backend & Cloud Architecture

- **APIs & Services:** Python FastAPI for AI/data workloads, or Node.js / TypeScript for unified full-stack apps.
- **Data & Caching:** PostgreSQL with strict schemas plus Redis for low-latency caching and rate limiting.
- **Cloud & CI/CD:** Dockerized deployments, automated testing, uptime alerts, and global CDN caching.

See **/services/cloud-operations** and **/services/software-engineering**, or chat with us on **WhatsApp (${PHONE_DISPLAY})**.`;
  }

  return null;
}

/** Streams multi-turn Google Gemini responses using systemInstruction + SSE. */
async function tryGeminiStream(
  geminiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<Response | null> {
  const preferredModels = Array.from(
    new Set(
      [
        process.env.GEMINI_MODEL?.trim(),
        'gemini-3.5-flash-lite',
        'gemini-3.5-flash',
        'gemini-flash-latest',
        'gemini-flash-lite-latest',
      ].filter(Boolean)
    )
  ) as string[];

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  for (const model of preferredModels) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemPrompt }],
            },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1200,
            },
          }),
          signal: AbortSignal.timeout(20000),
        }
      );

      if (!response.ok || !response.body) continue;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      const processLine = (
        rawLine: string,
        controller: ReadableStreamDefaultController<Uint8Array>
      ) => {
        const trimmed = rawLine.trim();
        if (!trimmed.startsWith('data:')) return;
        const dataStr = trimmed.slice(5).trim();
        if (!dataStr || dataStr === '[DONE]') return;
        try {
          const parsed = JSON.parse(dataStr);
          const parts = parsed?.candidates?.[0]?.content?.parts;
          if (Array.isArray(parts)) {
            const textChunk = parts
              .filter((p: { thought?: boolean; text?: string }) => !p.thought && typeof p.text === 'string')
              .map((p: { text?: string }) => p.text || '')
              .join('');
            if (textChunk) {
              controller.enqueue(new TextEncoder().encode(textChunk));
            }
          }
        } catch {
          // Ignore incomplete SSE chunks
        }
      };

      const stream = new ReadableStream({
        async start(controller) {
          let buffer = '';
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              processLine(line, controller);
            }
          }
          buffer += decoder.decode();
          if (buffer.trim()) {
            for (const line of buffer.split('\n')) {
              processLine(line, controller);
            }
          }
          controller.close();
        },
      });

      return new NextResponse(stream, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Transfer-Encoding': 'chunked',
        },
      });
    } catch {
      // Try next Gemini model
    }
  }

  return null;
}

/** Streams multi-turn OpenAI ChatGPT responses. */
async function tryOpenAIStream(
  openaiApiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<Response | null> {
  try {
    const openaiModel = process.env.OPENAI_MODEL || 'gpt-4o-mini';
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: openaiModel,
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
        stream: true,
        temperature: 0.7,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok || !response.body) return null;

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        let buffer = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith('data: ')) continue;
            const dataStr = trimmed.slice(6);
            if (dataStr === '[DONE]') continue;

            try {
              const parsed = JSON.parse(dataStr);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                controller.enqueue(new TextEncoder().encode(content));
              }
            } catch {
              // Ignore partial frame
            }
          }
        }
        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';

  try {
    const rawData = await req.json();
    const result = chatSchema.safeParse(rawData);

    if (!result.success) {
      return NextResponse.json({ error: 'Invalid chat payload' }, { status: 400 });
    }

    const { messages, honeypot } = result.data;

    if (honeypot && honeypot.length > 0) {
      return new NextResponse('Spam blocked', { status: 400 });
    }

    const rateLimit = await checkRateLimit(ip, 'chat');
    if (!rateLimit.success) {
      return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
    }

    const lastUserMessage = messages[messages.length - 1]?.content || '';
    const systemPrompt = buildSystemPrompt();

    // 1. GOOGLE GEMINI API (Live SSE streaming with multi-turn context)
    const geminiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
    if (geminiKey.length > 10) {
      const geminiRes = await tryGeminiStream(geminiKey, systemPrompt, messages);
      if (geminiRes) return geminiRes;
    }

    // 2. OPENAI CHATGPT (if key is active and has credits)
    const openaiApiKey = (process.env.OPENAI_API_KEY || '').trim();
    if (openaiApiKey.startsWith('sk-') && openaiApiKey.length > 20) {
      const openaiRes = await tryOpenAIStream(openaiApiKey, systemPrompt, messages);
      if (openaiRes) return openaiRes;
    }

    // 3. ANTHROPIC CLAUDE
    const anthropicApiKey = (process.env.ANTHROPIC_API_KEY || '').trim();
    if (anthropicApiKey.startsWith('sk-ant-')) {
      try {
        const model = process.env.CHAT_MODEL || 'claude-3-5-haiku-20241022';
        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': anthropicApiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            model,
            max_tokens: 600,
            system: systemPrompt,
            messages: messages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            stream: true,
          }),
          signal: AbortSignal.timeout(15000),
        });

        if (response.ok && response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();

          const stream = new ReadableStream({
            async start(controller) {
              let buffer = '';
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                  if (line.startsWith('data: ')) {
                    const dataStr = line.slice(6).trim();
                    if (dataStr === '[DONE]') continue;
                    try {
                      const parsed = JSON.parse(dataStr);
                      if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                        controller.enqueue(new TextEncoder().encode(parsed.delta.text));
                      }
                    } catch {
                      // Ignore partial chunk
                    }
                  }
                }
              }
              controller.close();
            },
          });

          return new NextResponse(stream, {
            headers: {
              'Content-Type': 'text/plain; charset=utf-8',
              'Transfer-Encoding': 'chunked',
            },
          });
        }
      } catch {
        // Fall through to local + live lookup engine
      }
    }

    // 4. REAL-TIME DATE/TIME, MATH, AUTENTECH CONSULTANT & LIVE KNOWLEDGE FALLBACK
    const smartAnswer =
      generateAutenTechResponse(lastUserMessage) ||
      (await fetchLiveKnowledgeAnswer(lastUserMessage)) ||
      `I checked our live knowledge engine for **"${lastUserMessage.trim()}"**, and I'd need an active **Gemini API key** (\`GEMINI_API_KEY\` in \`.env.local\`) or **OpenAI billing quota** to answer open-ended ChatGPT-style prompts beyond AutenTech topics, live date/time, math, and Wikipedia summaries.

For any AutenTech project questions, reach us directly:
- **WhatsApp:** ${PHONE_DISPLAY}
- **Gmail:** ${PUBLIC_EMAIL}`;

    const stream = new ReadableStream({
      async start(controller) {
        const words = smartAnswer.split(' ');
        for (let i = 0; i < words.length; i += 4) {
          const chunk = words.slice(i, i + 4).join(' ') + ' ';
          controller.enqueue(new TextEncoder().encode(chunk));
          await new Promise((resolve) => setTimeout(resolve, 20));
        }
        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
