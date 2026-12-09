import { ArrowLeftRight, Bike, CloudRain, Umbrella } from 'lucide-react';

const SUGGESTIONS = [
  {
    title: 'Rain & Forecast',
    question: 'Will it rain today?',
    icon: CloudRain,
  },
  {
    title: 'Daily Planning',
    question: 'Should I carry an umbrella?',
    icon: Umbrella,
  },
  {
    title: 'Weather Comparison',
    question: "Compare today's and tomorrow's weather.",
    icon: ArrowLeftRight,
  },
  {
    title: 'Outdoor Activities',
    question: 'Is it a good day for cycling?',
    icon: Bike,
  },
];

export default function SuggestedQuestions({ onSelect, disabled }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {SUGGESTIONS.map(({ title, question, icon: Icon }) => (
        <button
          key={title}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(question)}
          className="group flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 text-left ambient-shadow transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:shadow-md focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eff4ff] text-[#0EA5E9] transition-colors group-hover:bg-[#0EA5E9] group-hover:text-white">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-xs font-semibold text-[#0b1c30] group-hover:text-[#006591]">
              {title}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-[#64748b]">{question}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
