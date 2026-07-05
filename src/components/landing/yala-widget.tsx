'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, X } from 'lucide-react';
import Image from 'next/image';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface YalaWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  scrolled?: boolean;
}

interface WidgetMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const WELCOME_MESSAGE: WidgetMessage = {
  id: 'yala-welcome',
  role: 'assistant',
  content:
    'Magandang araw! Ako si Y.A.L.A., ang iyong AI Legislative Assistant para sa Municipality of Pitogo. Paano kita matutulungan ngayon?',
};

const QUICK_REPLIES = [
  'Paano mag-apply ng business permit?',
  'Local tax information',
  'Barangay clearance requirements',
];

function generateId(): string {
  return `yala-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export default function YalaWidget({ isOpen, onToggle, scrolled = false }: YalaWidgetProps) {
  const [messages, setMessages] = useState<WidgetMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Focus input when panel opens on desktop
  useEffect(() => {
    if (isOpen && inputRef.current) {
      const timeout = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: WidgetMessage = {
      id: generateId(),
      role: 'user',
      content: trimmed,
    };

    const assistantId = generateId();
    const assistantMsg: WidgetMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages
        .filter((m) => m.id !== 'yala-welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          module: 'yala',
          message: trimmed,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        const data = await response.json();
        const content = data.content || data.response || '';

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content } : m
          )
        );
      } else if (response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (
              trimmedLine.startsWith('data: ') &&
              !trimmedLine.includes('[DONE]')
            ) {
              try {
                const parsed = JSON.parse(trimmedLine.slice(6));
                fullContent += parsed.text; // eslint-disable-line

                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId ? { ...m, content: fullContent } : m
                  )
                );
              } catch {
                // Skip malformed SSE lines
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('YALA chat error:', error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  'Pasensya na, may naganap na error. Pakisubukan muli.',
              }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleQuickReply = (text: string) => {
    sendMessage(text);
  };

  const showQuickReplies = messages.length <= 1;

  return (
    <>
      {/* Chat Panel - Full screen on mobile, floating card on desktop */}
      <div
        className={cn(
          'fixed z-50 flex flex-col overflow-hidden bg-white shadow-2xl transition-all duration-300 ease-in-out',
          // Mobile: full screen
          'inset-0 rounded-none',
          // Desktop: floating card
          'md:inset-auto md:bottom-24 md:right-6 md:h-[520px] md:w-96 md:rounded-xl md:border',
          isOpen
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-95 opacity-0'
        )}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between bg-amber-500 px-4 py-4 md:py-3">
          <div>
            <h3 className="text-base font-bold text-white md:text-sm">Y.A.L.A.</h3>
            <p className="text-sm text-amber-100 md:text-xs">
              Your AI Legislative Assistant
            </p>
          </div>
          <button
            onClick={onToggle}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-amber-600 md:h-7 md:w-7"
            aria-label="Close chat"
          >
            <X className="h-5 w-5 md:h-4 md:w-4" />
          </button>
        </div>

        {/* Messages Area */}
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-3 p-4 md:p-3">
            {messages.map((message) => {
              const isUser = message.role === 'user';

              return (
                <div
                  key={message.id}
                  className={cn(
                    'flex',
                    isUser ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed md:px-3 md:py-2 md:text-xs',
                      isUser
                        ? 'rounded-br-sm bg-amber-500 text-white'
                        : 'rounded-bl-sm bg-slate-100 text-slate-800'
                    )}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {isLoading &&
              messages.length > 0 &&
              messages[messages.length - 1]?.content === '' && (
                <div className="flex justify-start">
                  <div className="rounded-xl rounded-bl-sm bg-slate-100 px-4 py-3 md:px-3 md:py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms] md:h-1.5 md:w-1.5" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms] md:h-1.5 md:w-1.5" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms] md:h-1.5 md:w-1.5" />
                    </div>
                  </div>
                </div>
              )}

            {/* Quick Reply Buttons */}
            {showQuickReplies && (
              <div className="flex flex-wrap gap-2 pt-2">
                {QUICK_REPLIES.map((text) => (
                  <button
                    key={text}
                    onClick={() => handleQuickReply(text)}
                    disabled={isLoading}
                    className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-100 active:bg-amber-200 disabled:opacity-50 md:px-3 md:py-1.5 md:text-xs"
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t p-4 md:p-3">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your question..."
              disabled={isLoading}
              className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-3 text-base outline-none transition-colors placeholder:text-slate-400 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 disabled:opacity-50 md:px-3 md:py-2 md:text-sm"
              style={{ fontSize: '16px' }}
            />
            <button
              onClick={handleSubmit}
              disabled={isLoading || !input.trim()}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white transition-colors hover:bg-amber-600 active:bg-amber-700 disabled:opacity-50 md:h-9 md:w-9"
              aria-label="Send message"
            >
              <Send className="h-5 w-5 md:h-4 md:w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Action Button - only visible after scrolling past hero */}
      <button
        onClick={onToggle}
        className={cn(
          'fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg ring-2 ring-amber-500/30 transition-all duration-300 hover:shadow-xl hover:ring-amber-500/60 active:scale-95',
          // Hide until scrolled
          scrolled ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-4 opacity-0 pointer-events-none',
          isOpen && 'md:flex hidden'
        )}
        aria-label="Open Y.A.L.A. chat assistant"
      >
        <Image
          src="/images/yala-avatar.png"
          alt="Y.A.L.A. - AI Legislative Assistant"
          width={52}
          height={52}
          className="h-[52px] w-[52px] rounded-full object-cover"
        />
      </button>
    </>
  );
}
