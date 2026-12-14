'use client';

import React, { useState, useRef, useEffect } from 'react';
import { copy } from '@/data/copy';
import { track } from '@/lib/analytics';
import { gmailUrl, whatsappUrl, PUBLIC_EMAIL } from '@/data/site';
import { X, Send, Bot, RefreshCw, MessageSquare, Mail } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function renderInlineTokens(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="px-1 py-0.5 rounded bg-bg-2 border border-hair font-mono text-[11px] text-cyan">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedChatMessage({ content }: { content: string }) {
  const lines = content.split('\n');
  return (
    <div className="flex flex-col gap-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line.startsWith('### ')) {
          return (
            <div key={idx} className="font-display font-bold text-[13px] text-cyan pt-0.5">
              {line.slice(4)}
            </div>
          );
        }

        if (line.startsWith('- ') || line.startsWith('• ')) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-1">
              <span className="text-signal font-bold mt-0.5">•</span>
              <span>{renderInlineTokens(line.slice(2))}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineTokens(line)}</p>;
      })}
    </div>
  );
}

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: copy.chat.greeting },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();

    // Focus trap & Escape listener (§28.3)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    if (messages.length >= 20) {
      setError('You have reached the maximum 20 messages for this session. Please reach us on WhatsApp or Gmail to continue.');
      return;
    }

    const newMsgs: Message[] = [...messages, { role: 'user', content: text.slice(0, 500) }];
    setMessages(newMsgs);
    setInput('');
    setLoading(true);
    setError(null);

    track('chat_message_sent', { index: newMsgs.length });

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMsgs.slice(-12).map((m) => ({
            role: m.role,
            content: m.content.slice(0, 4000),
          })),
        }),
      });

      if (!res.ok) {
        throw new Error(copy.chat.error);
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let assistantReply = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          assistantReply += chunk;
          setMessages((prev) => {
            const updated = [...prev];
            if (updated[updated.length - 1].role === 'assistant') {
              updated[updated.length - 1].content = assistantReply;
            } else {
              updated.push({ role: 'assistant', content: assistantReply });
            }
            return updated;
          });
        }
      }
    } catch {
      setError(copy.chat.error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookHandoff = () => {
    track('chat_handoff_book');
    onClose();
  };

  return (
    <div
      className="fixed bottom-20 left-3 right-3 sm:left-6 sm:right-auto md:bottom-20 md:w-[380px] max-h-[78dvh] md:max-h-[70dvh] z-55 flex flex-col rounded-2xl glass-panel border-hair shadow-3 bg-bg-2/95 backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200"
      role="dialog"
      aria-label="AutenTech AI Assistant Panel"
    >
      {/* Header */}
      <div className="p-4 border-b border-hair flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-signal/20 flex items-center justify-center text-signal">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-semibold text-sm text-ink">AutenTech Assistant</span>
              <span className="px-1.5 py-0.2 rounded-full bg-signal/20 text-signal text-[9px] font-mono font-bold">AI</span>
            </div>
            <span className="text-[11px] text-ink-soft">Grounded in verified services</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-ink-soft hover:text-ink rounded-lg focus-visible:outline-signal"
          aria-label="Close Assistant"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Message List */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 min-h-[220px] max-h-[380px]"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex flex-col ${
              m.role === 'user' ? 'items-end' : 'items-start'
            } animate-in fade-in duration-200`}
          >
            <div
              className={`p-3 rounded-xl text-xs leading-relaxed max-w-[85%] ${
                m.role === 'user'
                  ? 'bg-signal text-white font-medium rounded-tr-none'
                  : 'bg-glass border border-hair text-ink rounded-tl-none'
              }`}
            >
              {m.role === 'user' ? m.content : <FormattedChatMessage content={m.content} />}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-1.5 text-xs text-ink-faint">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-signal" />
            <span>Assistant thinking...</span>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex flex-col gap-2">
            <p>{error}</p>
            <div className="flex items-center gap-2 pt-1">
              <a href={`mailto:${PUBLIC_EMAIL}`} className="underline hover:text-white inline-flex items-center gap-1">
                <Mail className="w-3 h-3" /> Email
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="underline hover:text-white inline-flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Quick Starters */}
        {messages.length <= 2 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {copy.chat.starters.map((starter, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(starter)}
                className="px-2.5 py-1.5 rounded-lg border border-hair bg-bg hover:border-signal/50 text-[11px] text-ink-soft hover:text-ink transition-colors text-left"
              >
                {starter}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="p-3 border-t border-hair bg-bg-2 flex flex-col gap-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-2 relative"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 500))}
            placeholder={copy.chat.placeholder}
            maxLength={500}
            className="flex-1 px-3 py-2 rounded-xl bg-bg border border-hair text-xs text-ink placeholder:text-ink-faint focus-visible:outline-signal pr-12 min-h-[44px]"
          />
          {input.length >= 400 && (
            <span className="absolute right-12 text-[10px] text-ink-faint">
              {input.length}/500
            </span>
          )}
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-signal text-bg disabled:opacity-40 min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-signal"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Permanent Contact CTAs (WhatsApp & Gmail) */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-[10px] text-ink-faint leading-tight">
            {copy.chat.footnote}
          </span>
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookHandoff}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#25D366] hover:underline"
            >
              <MessageSquare className="w-3 h-3" />
              WhatsApp
            </a>
            <a
              href={gmailUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookHandoff}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-signal hover:underline"
            >
              <Mail className="w-3 h-3" />
              Gmail
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
