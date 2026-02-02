'use client';

import { useChat } from '@ai-sdk/react';
import { Send, Bot, User, Terminal } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

export default function Chat() {
  const { messages, sendMessage, status } = useChat();
  const isLoading = status === 'submitted' || status === 'streaming';
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const term = input;
    setInput('');
    await sendMessage({ text: term });
  };

  // Helper to render message content safely
  const renderContent = (m: any) => {
    if (typeof m.content === 'string') return m.content;
    if (Array.isArray(m.parts)) {
      return m.parts
        .filter((part: any) => part.type === 'text')
        .map((part: any) => part.text)
        .join('');
    }
    return JSON.stringify(m);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-950 text-gray-100 font-mono">
      {/* Header */}
      <header className="flex items-center p-4 border-b border-gray-800 bg-gray-900/50 backdrop-blur">
        <Terminal className="w-6 h-6 mr-3 text-green-500" />
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600">
          Clawdbot Gateway Interface
        </h1>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-gray-800">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 opacity-50">
            <Bot className="w-16 h-16 mb-4" />
            <p>System Ready. Waiting for input...</p>
          </div>
        )}
        
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start ${
              m.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`flex max-w-[80%] rounded-lg p-4 shadow-lg ${
                m.role === 'user'
                  ? 'bg-emerald-900/30 border border-emerald-800/50 text-emerald-100'
                  : 'bg-gray-900 border border-gray-800 text-gray-300'
              }`}
            >
              <div className="mr-3 mt-1 shrink-0">
                {m.role === 'user' ? (
                  <User className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Bot className="w-5 h-5 text-blue-500" />
                )}
              </div>
              <div className="whitespace-pre-wrap leading-relaxed">
                {renderContent(m)}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
           <div className="flex justify-start">
             <div className="flex max-w-[80%] rounded-lg p-4 bg-gray-900 border border-gray-800">
               <Bot className="w-5 h-5 text-blue-500 mr-3 animate-pulse" />
               <span className="text-gray-500 text-sm">Processing...</span>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-gray-900/80 border-t border-gray-800 backdrop-blur">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative">
          <input
            className="w-full bg-gray-950 text-gray-100 rounded-xl border border-gray-700 p-4 pr-12 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all shadow-inner"
            value={input}
            placeholder="Execute command or query..."
            onChange={handleInputChange}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-2 p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
