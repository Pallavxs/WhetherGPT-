const STARTER_QUESTIONS = [
  'Will it rain today?',
  'Should I carry an umbrella?',
  "Compare today's and tomorrow's weather.",
  'Is it a good day for cycling?',
  "What's the current air quality?",
];

export default function SuggestedQuestions({ onSelect, disabled }) {
  return (
    <div className="flex flex-wrap gap-2">
      {STARTER_QUESTIONS.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(question)}
          className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#006591] transition hover:border-[#0ea5e9] hover:bg-[#eff4ff] disabled:opacity-50"
        >
          {question}
        </button>
      ))}
    </div>
  );
}
