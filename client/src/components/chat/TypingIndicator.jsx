import { Bot } from 'lucide-react';

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3.5">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e5eeff] text-[#006591]">
        <Bot className="h-5 w-5" />
      </div>
      <div className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2.5 ambient-shadow">
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#0ea5e9] [animation-delay:-0.2s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#0ea5e9] [animation-delay:-0.1s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#0ea5e9]" />
        </div>
        <span className="text-xs font-medium text-[#3e4850]">
          Retrieving weather data...
        </span>
      </div>
    </div>
  );
}
