'use client';

import Header from '@/components/shared/header';
import ChatInterface from '@/components/ella/chat-interface';

export default function EllaPage() {
  return (
    <div className="flex h-screen flex-col">
      <Header title="E.L.L.A. - Legal Research" />
      <ChatInterface />
    </div>
  );
}
