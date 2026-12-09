import { MessageSquare, Plus, Trash2, X } from 'lucide-react';

export default function ChatSidebar({
  conversations,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
  open,
  onClose,
}) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/25 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 right-0 z-40 flex w-72 flex-col border-l border-slate-200/80 bg-white p-4 transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0ea5e9] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0284c7]"
          >
            <Plus className="h-4 w-4" />
            New Conversation
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close history"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Recent Chats
        </p>

        <div className="flex-1 space-y-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <p className="px-2 py-4 text-xs text-[#64748b]">No conversations yet.</p>
          ) : (
            conversations.map((conv) => {
              const isActive = conv._id === activeId;
              return (
                <div
                  key={conv._id}
                  className={`group flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                    isActive
                      ? 'bg-[#eff4ff] font-semibold text-[#006591]'
                      : 'text-[#3e4850] hover:bg-slate-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(conv._id);
                      onClose();
                    }}
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{conv.title}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete conversation "${conv.title}"?`)) {
                        onDelete(conv._id);
                      }
                    }}
                    aria-label={`Delete ${conv.title}`}
                    className="ml-1.5 rounded-md p-1 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:bg-rose-50 hover:text-rose-600 focus:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
}
