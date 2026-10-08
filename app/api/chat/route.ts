import { NextRequest, NextResponse } from 'next/server';
import { chatSchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/ratelimit';
import { departmentList } from '@/data/departments';
import { copy } from '@/data/copy';
import { PUBLIC_EMAIL, PHONE_DISPLAY, LOCATION } from '@/data/site';

export const dynamic = 'force-dynamic';

function buildSystemPrompt(): string {
  const deptDescriptions = departmentList
    .map(
      (d) => `Department: ${d.title} (slug: ${d.slug})
Headline: ${d.headline}
Services: ${d.services.map((s) => `${s.name}: ${s.description}`).join('; ')}`
    )
    .join('\n\n');

  const faqList = copy.faq.items
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join('\n\n');

  const whatWeDontDo = copy.whatWeDontDo.items.join('\n- ');

  return `You are the AI assistant for Lumavane, a two-founder AI and IT engineering agency based in ${LOCATION}.
Contact: Email ${PUBLIC_EMAIL}, Phone ${PHONE_DISPLAY}.

RULES (§28.1):
1. You may explain what Lumavane builds, how booking works, and suggest the right department based on the user's problem.
2. You MUST NOT state specific prices, exact timelines, guarantees, legal promises, client names, statistics, or case results (because they are not in the data). If asked for pricing, say: "We don't use fixed price lists because every business is different. Book a free call to get a clear written quote."
3. Never give medical, legal, or financial advice.
4. Never write code or essays for visitors.
5. Max 120 words per reply. Use plain, confident language. No jargon, no banned words (revolutionary, cutting-edge, next-gen, synergy, leverage, world-class, seamless, unlock, game-changing).
6. Always identify as an AI assistant.
7. Always offer the booking page (/book) if unsure or when answering specific scoping questions.

VERIFIED DEPARTMENTS:
${deptDescriptions}

FREQUENTLY ASKED QUESTIONS:
${faqList}

WHAT WE DO NOT DO:
- ${whatWeDontDo}
`;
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

    // Rate Limiting
    const rateLimit = await checkRateLimit(ip, 'chat');
    if (!rateLimit.success) {
      return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
    }

    console.info(JSON.stringify({ event: 'chat_request', ts: Date.now(), msgCount: messages.length }));

    // Test Dry Run Simulation (§28.2)
    if (process.env.CHAT_DRY_RUN === '1') {
      const lastMsg = messages[messages.length - 1]?.content.toLowerCase() || '';
      let reply = "I'm Lumavane's AI assistant. We build custom software, AI automation, and cloud systems. You can book a free call at /book.";

      if (lastMsg.includes('price') || lastMsg.includes('cost')) {
        reply = "We don't use fixed price lists because every business is different. Tell us your goal on a free architecture call and we'll send a clear written quote at /book.";
      } else if (lastMsg.includes('don\'t') || lastMsg.includes('not do')) {
        reply = "We don't sell hardware, provide on-site IT, or offer 24/7 phone support. We build software, cloud, and AI systems remotely.";
      } else if (lastMsg.includes('ai') || lastMsg.includes('automation')) {
        reply = "Our AI & Automation department builds custom AI models, LLM workflows, and WhatsApp chatbots. Book a call at /book to discuss your workflow.";
      }

      return new NextResponse(reply, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey || process.env.CHAT_ENABLED === '0') {
      return new NextResponse(
        "I'm Lumavane's AI assistant. To discuss your project, please book a free architecture call at /book.",
        { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
      );
    }

    const model = process.env.CHAT_MODEL || 'claude-haiku-5-5';
    const systemPrompt = buildSystemPrompt();

    // Call Anthropic Messages API with streaming fetch (§28.2)
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model,
        max_tokens: 300,
        system: systemPrompt,
        messages: messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        stream: true,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'AI service unavailable' }, { status: 502 });
    }

    // Stream transformation to plain text tokens
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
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
              } catch (e) {}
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
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
