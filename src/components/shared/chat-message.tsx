'use client';

import type { ChatMessage as ChatMessageType } from '@/types';

interface ChatMessageProps {
  message: ChatMessageType;
}

function formatTimestamp(date: Date): string {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function renderContent(content: string) {
  const lines = content.split('\n');

  return lines.map((line, lineIndex) => {
    if (line.trim() === '') {
      return <br key={lineIndex} />;
    }

    // Process inline formatting
    const parts: React.ReactNode[] = [];
    let remaining = line;
    let partIndex = 0;

    while (remaining.length > 0) {
      // Check for [Section XXX] badges
      const sectionMatch = remaining.match(/\[Section\s+[\d\w().\-\s]+\]/);
      // Check for [Section XXX - Title] badges
      const sectionTitleMatch = remaining.match(
        /\[Section\s+[\d\w().\-\s]+-[^\]]+\]/
      );

      // Check for **bold** text
      const boldMatch = remaining.match(/\*\*(.+?)\*\*/);

      const matchToUse = sectionTitleMatch || sectionMatch;
      const sectionIdx = matchToUse
        ? remaining.indexOf(matchToUse[0])
        : Infinity;
      const boldIdx = boldMatch ? remaining.indexOf(boldMatch[0]) : Infinity;

      if (sectionIdx === Infinity && boldIdx === Infinity) {
        // No more matches, push remaining text
        parts.push(<span key={partIndex++}>{remaining}</span>);
        break;
      }

      if (sectionIdx <= boldIdx && matchToUse) {
        // Section badge comes first
        if (sectionIdx > 0) {
          parts.push(
            <span key={partIndex++}>{remaining.substring(0, sectionIdx)}</span>
          );
        }
        parts.push(
          <span
            key={partIndex++}
            className="mx-0.5 inline-block rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700"
          >
            {matchToUse[0]}
          </span>
        );
        remaining = remaining.substring(sectionIdx + matchToUse[0].length);
      } else if (boldMatch) {
        // Bold text comes first
        if (boldIdx > 0) {
          parts.push(
            <span key={partIndex++}>{remaining.substring(0, boldIdx)}</span>
          );
        }
        parts.push(
          <strong key={partIndex++} className="font-semibold">
            {boldMatch[1]}
          </strong>
        );
        remaining = remaining.substring(boldIdx + boldMatch[0].length);
      }
    }

    return (
      <p key={lineIndex} className="mb-1 last:mb-0">
        {parts}
      </p>
    );
  });
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[80%] ${
          isUser ? 'order-1' : 'order-1'
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isUser
              ? 'rounded-br-sm bg-blue-600 text-white'
              : 'rounded-bl-sm border border-slate-200 bg-white text-slate-800'
          }`}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <div className="space-y-0.5">{renderContent(message.content)}</div>
          )}
        </div>
        <p
          className={`mt-1 text-xs text-slate-400 ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {formatTimestamp(message.timestamp)}
        </p>
      </div>
    </div>
  );
}
