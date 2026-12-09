import { useEffect, useRef } from 'react';
import { Bot, History, MapPin, RefreshCw } from 'lucide-react';
import { formatLocationName } from '../../utils/weatherFormatters.js';
import ChatInput from './ChatInput.jsx';
import ChatMessage from './ChatMessage.jsx';
import SuggestedQuestions from './SuggestedQuestions.jsx';
import TypingIndicator from './TypingIndicator.jsx';

export default function ChatWindow({
  messages,
  sending,
  loading,
  error,
  selectedLocation,
  onSend,
  onRetry,
  onOpenHistory,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, sending]);

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-[#f8f9ff]">
      <div className="flex items-center justify-between border-b border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur-xs md:px-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#004c6e]">
          <MapPin className="h-3.5 w-3.5 text-[#0ea5e9]" />
          <span>Context: {formatLocationName(selectedLocation)}</span>
        </div>

        <button
          type="button"
          onClick={onOpenHistory}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#3e4850] lg:hidden"
        >
          <History className="h-3.5 w-3.5" />
          History
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-5">
          {loading && messages.length === 0 && (
            <p className="text-center text-sm text-[#64748b]">Loading conversation...</p>
          )}

          {!loading && messages.length === 0 && (
            <div className="rounded-2xl bg-white p-8 text-center ambient-shadow">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4ff] text-[#006591]">
                <Bot className="h-6 w-6" />
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0b1c30]">
                Ask WeatherGPT anything
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-[#64748b]">
                Get real-time forecasts, umbrella advice, air quality checks, and historical weather insights grounded in Open-Meteo data.
              </p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <ChatMessage key={msg._id || `${msg.role}-${idx}`} message={msg} />
          ))}

          {sending && <TypingIndicator />}

          {error && (
            <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <span>{error}</span>
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-rose-700"
              >
                <RefreshCw className="h-3 w-3" />
                Dismiss
              </button>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t border-slate-200/70 bg-[#f8f9ff] px-4 py-4 md:px-8">
        <div className="mx-auto max-w-3xl space-y-3">
          <SuggestedQuestions onSelect={onSend} disabled={sending} />
          <ChatInput onSend={onSend} sending={sending} />
        </div>
      </div>
    </div>
  );
}
