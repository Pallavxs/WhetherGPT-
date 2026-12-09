import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function sanitizeHref(href) {
  if (!href) return '#';
  const trimmed = href.trim();
  if (/^(https?:|mailto:|\/)/i.test(trimmed)) {
    return trimmed;
  }
  return '#';
}

const MARKDOWN_COMPONENTS = {
  h1: ({ children }) => (
    <h1 className="mt-4 mb-2 font-display text-lg font-semibold text-[#0b1c30] first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-4 mb-2 font-display text-base font-semibold text-[#0b1c30] first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-3.5 mb-1.5 font-display text-sm font-semibold text-[#006591] first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-3 mb-1 font-display text-sm font-medium text-[#0b1c30] first:mt-0">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-sm leading-relaxed text-[#0b1c30] [&:not(:last-child)]:mb-3">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="my-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#0b1c30]">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-2.5 list-decimal space-y-1.5 pl-5 text-sm text-[#0b1c30]">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-[#0b1c30]">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-[#3e4850]">{children}</em>,
  blockquote: ({ children }) => (
    <blockquote className="my-3 border-l-2 border-[#0ea5e9] bg-[#eff4ff]/50 py-1.5 pl-3 text-sm text-[#3e4850]">
      {children}
    </blockquote>
  ),
  code: ({ className, children }) => {
    const isBlock = Boolean(className);
    if (isBlock) {
      return (
        <code className="block font-mono text-xs leading-relaxed text-slate-100">
          {children}
        </code>
      );
    }
    return (
      <code className="rounded-md bg-[#eff4ff] px-1.5 py-0.5 font-mono text-xs text-[#006591]">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-3 overflow-x-auto rounded-xl bg-slate-900 p-3.5 text-xs text-slate-100">
      {children}
    </pre>
  ),
  a: ({ href, children }) => (
    <a
      href={sanitizeHref(href)}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-[#0ea5e9] underline underline-offset-2 hover:text-[#0284c7]"
    >
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full border-collapse text-left text-xs">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#eff4ff] text-[#006591]">{children}</thead>
  ),
  th: ({ children }) => <th className="px-3 py-2 font-semibold">{children}</th>,
  td: ({ children }) => (
    <td className="border-t border-slate-100 px-3 py-2 text-[#0b1c30] tabular-nums">
      {children}
    </td>
  ),
  hr: () => <hr className="my-3 border-slate-200" />,
};

export default function MarkdownContent({ content }) {
  return (
    <div className="min-w-0 break-words">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
        {content || ''}
      </ReactMarkdown>
    </div>
  );
}
