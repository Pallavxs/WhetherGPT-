import { useEffect, useRef } from 'react';
import { History, MapPin, RefreshCw } from 'lucide-react';
import { formatLocationName } from '../../utils/weatherFormatters.js';
import ChatInput from './ChatInput.jsx';
import ChatMessage from './ChatMessage.jsx';
import SuggestedQuestions from './SuggestedQuestions.jsx';
import TypingIndicator from './TypingIndicator.jsx';

function WeatherWelcomeIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 104"
      fill="none"
      className="mx-auto mb-5 h-20 w-36 sm:h-24 sm:w-44"
    >
      {/* Subtle atmospheric arcs */}
      <path
        d="M16 74C46 56 134 56 164 74"
        stroke="#BAE6FD"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <path
        d="M30 86C62 72 118 72 150 86"
        stroke="#E2E8F0"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Small location markers */}
      <circle cx="34" cy="64" r="3" fill="#0EA5E9" fillOpacity="0.45" />
      <circle cx="148" cy="60" r="3" fill="#0EA5E9" fillOpacity="0.35" />
      <circle cx="148" cy="60" r="7" stroke="#0EA5E9" strokeOpacity="0.2" strokeWidth="1" />

      {/* Soft sky halo + Sun */}
      <circle cx="104" cy="36" r="22" fill="#E0F2FE" />
      <circle cx="104" cy="36" r="12" fill="#FACC15" />
      <path
        d="M104 17V20M104 52V55M85 36H88M120 36H123M90.5 22.5L92.7 24.7M115.3 47.3L117.5 49.5M117.5 22.5L115.3 24.7M92.7 47.3L90.5 49.5"
        stroke="#F59E0B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Clean white/blue cloud */}
      <path
        d="M62 66H104C111.18 66 117 60.18 117 53C117 46.37 112.03 40.9 105.62 40.1C103.32 32.51 96.27 27 87.92 27C77.69 27 69.4 35.29 69.4 45.52C69.4 46.06 69.42 46.59 69.47 47.12C63.01 48.03 58 53.58 58 60.3C58 63.45 60.55 66 62 66Z"
        fill="#FFFFFF"
        stroke="#0EA5E9"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AtmosphericBackgroundLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 900 600"
      fill="none"
    >
      <path
        d="M-40 160 C180 110, 340 210, 560 155 C720 115, 830 175, 940 140"
        stroke="#E2E8F0"
        strokeWidth="1"
      />
      <path
        d="M-40 310 C190 265, 390 365, 610 305 C750 268, 845 310, 940 285"
        stroke="#DBEAFE"
        strokeWidth="1"
        strokeDasharray="5 5"
      />
      <path
        d="M-40 460 C210 420, 420 500, 650 445 C780 415, 860 450, 940 430"
        stroke="#E2E8F0"
        strokeWidth="1"
      />
    </svg>
  );
}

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
  const showEmptyState = !loading && messages.length === 0 && !sending;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, sending]);

  return (
    <div className="relative flex min-w-0 flex-1 flex-col bg-[#f8f9ff]">
      <div className="relative z-10 flex items-center justify-between border-b border-slate-200/70 bg-white/85 px-4 py-3 backdrop-blur-xs md:px-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#004c6e]">
          <MapPin className="h-3.5 w-3.5 text-[#0EA5E9]" />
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

      <div className="relative flex-1 overflow-y-auto px-4 py-6 md:px-8">
        {showEmptyState && <AtmosphericBackgroundLines />}

        <div className="relative z-10 mx-auto flex min-h-full max-w-3xl flex-col gap-5">
          {loading && messages.length === 0 && (
            <p className="my-auto text-center text-sm text-[#64748b]">Loading conversation...</p>
          )}

          {showEmptyState && (
            <div className="my-auto py-4">
              <div className="mx-auto mb-8 max-w-lg text-center">
                <WeatherWelcomeIllustration />
                <h1 className="font-display text-2xl font-semibold tracking-tight text-[#0b1c30] sm:text-3xl">
                  Your weather, understood.
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[#64748b] sm:text-base">
                  Ask anything about forecasts, air quality, travel conditions, or the weather ahead.
                </p>
              </div>

              <SuggestedQuestions onSelect={onSend} disabled={sending} />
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

      <div className="relative z-10 bg-gradient-to-t from-[#f8f9ff] via-[#f8f9ff] to-transparent px-4 pt-2 pb-5 md:px-8">
        <div className="mx-auto max-w-3xl">
          <ChatInput onSend={onSend} sending={sending} />
        </div>
      </div>
    </div>
  );
}
