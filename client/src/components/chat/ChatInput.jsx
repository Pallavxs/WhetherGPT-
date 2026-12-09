import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';

export default function ChatInput({ onSend, sending }) {
  const [text, setText] = useState('');
  const [validationError, setValidationError] = useState('');

  function submit() {
    const trimmed = text.trim();
    if (!trimmed) {
      setValidationError('Please enter a weather question.');
      return;
    }
    setValidationError('');
    onSend(trimmed);
    setText('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!sending) submit();
    }
  }

  return (
    <div>
      {validationError && (
        <p className="mb-1.5 text-xs font-medium text-rose-600">{validationError}</p>
      )}
      <div className="flex items-end gap-2.5 rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-[0_8px_28px_rgba(15,23,42,0.06)] transition focus-within:border-[#0EA5E9] focus-within:ring-2 focus-within:ring-[#0EA5E9]/20">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (validationError) setValidationError('');
          }}
          onKeyDown={handleKeyDown}
          disabled={sending}
          placeholder="Ask about rain, air quality, forecasts, or travel conditions..."
          aria-label="Ask WeatherGPT"
          className="max-h-36 min-h-[42px] flex-1 resize-none bg-transparent px-3 py-2 text-sm text-[#0b1c30] placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
        />
        <button
          type="button"
          onClick={submit}
          disabled={sending}
          aria-label="Send message"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9] text-white transition hover:bg-[#0284c7] focus:ring-2 focus:ring-[#0EA5E9]/35 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
