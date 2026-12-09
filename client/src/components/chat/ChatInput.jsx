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
      <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 ambient-shadow focus-within:border-[#0ea5e9] focus-within:ring-2 focus-within:ring-[#0ea5e9]/20">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (validationError) setValidationError('');
          }}
          onKeyDown={handleKeyDown}
          disabled={sending}
          placeholder="Ask WeatherGPT about rain, temperature, commute, or air quality..."
          aria-label="Ask WeatherGPT"
          className="max-h-36 min-h-[40px] flex-1 resize-none bg-transparent px-3 py-2 text-sm text-[#0b1c30] placeholder:text-[#64748b] focus:outline-none disabled:opacity-60"
        />
        <button
          type="button"
          onClick={submit}
          disabled={sending}
          aria-label="Send message"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0ea5e9] text-white transition hover:bg-[#0284c7] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
