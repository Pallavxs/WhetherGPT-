import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu } from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar.jsx';
import ChatSidebar from '../../components/chat/ChatSidebar.jsx';
import ChatWindow from '../../components/chat/ChatWindow.jsx';
import { logoutUser, selectUser } from '../../features/auth/authSlice.js';
import {
  clearChatError,
  deleteConversation,
  fetchConversation,
  fetchConversations,
  selectActiveConversation,
  selectChatError,
  selectChatLoading,
  selectChatSending,
  selectConversations,
  selectMessages,
  sendMessage,
  startNewConversation,
} from '../../features/chat/chatSlice.js';
import { selectSelectedLocation } from '../../features/weather/weatherSlice.js';

export default function AssistantPage() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const selectedLocation = useSelector(selectSelectedLocation);
  const conversations = useSelector(selectConversations);
  const activeConversation = useSelector(selectActiveConversation);
  const messages = useSelector(selectMessages);
  const loading = useSelector(selectChatLoading);
  const sending = useSelector(selectChatSending);
  const error = useSelector(selectChatError);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchConversations());
  }, [dispatch]);

  function handleSend(text) {
    dispatch(
      sendMessage({
        conversationId: activeConversation?._id || null,
        message: text,
        locationContext: selectedLocation,
      })
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8f9ff] text-[#0b1c30]">
      <Sidebar
        user={user}
        onLogout={() => dispatch(logoutUser())}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200/70 bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation"
            className="rounded-xl p-2 text-[#3e4850] hover:bg-[#eff4ff]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display text-base font-semibold text-[#0b1c30]">
            AI Weather Assistant
          </span>
          <div className="w-9" />
        </header>

        <div className="flex min-h-0 flex-1 overflow-hidden">
          <ChatWindow
            messages={messages}
            sending={sending}
            loading={loading}
            error={error}
            selectedLocation={selectedLocation}
            onSend={handleSend}
            onRetry={() => dispatch(clearChatError())}
            onOpenHistory={() => setHistoryOpen(true)}
          />

          <ChatSidebar
            conversations={conversations}
            activeId={activeConversation?._id || null}
            onSelect={(id) => dispatch(fetchConversation(id))}
            onNewChat={() => dispatch(startNewConversation())}
            onDelete={(id) => dispatch(deleteConversation(id))}
            open={historyOpen}
            onClose={() => setHistoryOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}
