import { Bot, CheckCircle2 } from 'lucide-react';
import { formatTime } from '../../utils/weatherFormatters.js';
import MarkdownContent from './MarkdownContent.jsx';
import WeatherResponseCard from './WeatherResponseCard.jsx';

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-xl rounded-2xl rounded-tr-sm bg-[#0ea5e9] px-5 py-3.5 text-white ambient-shadow">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          {message.createdAt && (
            <p className="mt-1.5 text-right text-[11px] text-sky-100 tabular-nums">
              {formatTime(message.createdAt)}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3.5">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0ea5e9] to-[#006591] text-white shadow-xs">
        <Bot className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm bg-white p-5 ambient-shadow">
        <MarkdownContent content={message.content} />

        {Array.isArray(message.weatherCards) &&
          message.weatherCards.map((card, idx) => (
            <WeatherResponseCard key={`${card.type}-${idx}`} card={card} />
          ))}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-[#64748b]">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#006c49]" />
            <span>
              {message.toolCalls?.length
                ? `Grounded via Open-Meteo (${message.toolCalls.map((t) => t.name).join(', ')})`
                : 'WeatherGPT Assistant'}
            </span>
          </div>
          {message.createdAt && <span className="tabular-nums">{formatTime(message.createdAt)}</span>}
        </div>
      </div>
    </div>
  );
}
