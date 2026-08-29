import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Mail, Plus, Send, Smile, X } from "lucide-react";
import { Avatar } from "./MessageStates/Avatar";
import { EmptyState, ListSkeleton, ThreadSkeleton } from "./MessageStates/Skeleton";
import { MessageRenderer } from "./MessageStates/MessageRenderer";
import { messagesIcon } from '../../assets/icons';

import { getMessagesData } from "../../services/chatService";
import "./MessageModal.css";

const AUTH_STATES = {
  GUEST: "guest",
  AUTHENTICATED: "authed",
};

export default function MessagesWidget({
  isOpen = true,
  onClose,
  authState = AUTH_STATES.AUTHENTICATED,
}) {
  const [conversations, setConversations] = useState([]);
  const [messagesById, setMessagesById] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const threadRef = useRef(null);

  const selectedConversation = useMemo(
    () => conversations.find(({ id }) => id === selectedId) ?? null,
    [conversations, selectedId]
  );

  const thread = useMemo(
    () => (selectedId ? messagesById[selectedId] ?? [] : []),
    [messagesById, selectedId]
  );

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getMessagesData();

      setConversations(data.conversations ?? []);
      setMessagesById(data.messagesById ?? {});
      setSelectedId((currentId) => {
        const hasCurrent = data.conversations?.some(
          ({ id }) => id === currentId
        );

        return hasCurrent
          ? currentId
          : data.conversations?.[0]?.id ?? null;
      });
    } catch (loadError) {
      console.error("Failed to load messages:", loadError);
      setError("Unable to load messages. Please try again.");
      setConversations([]);
      setMessagesById({});
      setSelectedId(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && authState === AUTH_STATES.AUTHENTICATED) {
      loadMessages();
    }
  }, [authState, isOpen, loadMessages]);

  useEffect(() => {
    if (!threadRef.current) return;

    threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [selectedId, thread.length]);

  const handleSelect = (id) => {
    setSelectedId(id);
    setDraft("");
  };

  const handleBackToList = () => {
    setSelectedId(null);
    setDraft("");
  };

  const handleSend = () => {
    const messageText = draft.trim();

    if (!messageText || !selectedId) return;

    const newMessage = {
      id: `local-${crypto.randomUUID()}`,
      type: "text",
      sender: "user",
      content: {
        message: messageText,
      },
    };

    setMessagesById((currentMessages) => ({
      ...currentMessages,
      [selectedId]: [...(currentMessages[selectedId] ?? []), newMessage],
    }));

    setDraft("");
  };

  if (!isOpen) return null;

  return (
    // <div className="mw-overlay">
      <div
        className={`mw-modal${selectedId ? " mw-modal--chat-active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Messages"
      >
        <aside className="mw-list-panel">
          <header className="mw-list-header">
            <img src={messagesIcon} alt="Messages" />
            <div className="mw-app-title">Messages</div>
          </header>

          <div className="mw-list-body bg-empty-state">
            {authState === AUTH_STATES.GUEST ? (
              <EmptyState
                // icon={<Mail size={40} strokeWidth={1.5} />}
                // title="Use the App for exclusive offers!"
                // subtitle="Once you start a new conversation, you'll see it listed here."
                // footer={
                //   <button type="button" className="mw-link mw-link--button">
                //     Login / Sign up
                //   </button>
                // }
              />
            ) : loading ? (
              <ListSkeleton />
            ) : error ? (
              <EmptyState subtitle={error} />
            ) : conversations.length === 0 ? (
              <EmptyState
                icon={<Mail size={40} strokeWidth={1.5} />}
                subtitle="Once you start a new conversation, you'll see it listed here."
              />
            ) : (
              conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  type="button"
                  className={`mw-list-item${
                    conversation.id === selectedId
                      ? " mw-list-item--active"
                      : ""
                  }`}
                  onClick={() => handleSelect(conversation.id)}
                >
                  <Avatar
                    url={conversation.avatarUrl}
                    initial={conversation.avatarInitial}
                    bg={conversation.avatarBg}
                    size="md"
                    shape="rounded"
                  />

                  <div className="mw-list-item__body">
                    <div className="mw-list-item__row">
                      <span className="mw-list-item__name">
                        {conversation.name}
                      </span>
                      <span className="mw-list-item__time">
                        {conversation.lastMessageTime}
                      </span>
                    </div>

                    <div className="mw-list-item__row">
                      <span className="mw-list-item__preview">
                        {conversation.lastMessage}
                      </span>

                      {conversation.unreadCount > 0 && (
                        <span className="mw-badge">
                          {conversation.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </aside>

        <section className="mw-chat-panel">
          <header className="mw-chat-header">
            <button
              type="button"
              className="mw-icon-btn mw-only-mobile"
              onClick={handleBackToList}
              aria-label="Back to conversations"
            >
              <ArrowLeft size={18} />
            </button>

            <span className="mw-chat-header-title">
              {selectedConversation?.name ?? "Daraz"}
            </span>

            <button
              type="button"
              className="mw-icon-btn"
              onClick={onClose}
              aria-label="Close messages"
            >
              <X size={18} />
            </button>
          </header>

          <div className="mw-thread" ref={threadRef}>
            {!selectedConversation ? (
              <EmptyState
                icon={<Mail size={40} strokeWidth={1.5} />}
                title="Use the App for exclusive offers!"
                subtitle="Once you start a new conversation, you'll see it listed here."
                footer={
                  <button type="button" className="mw-link-button">
                    Login /Sign up
                  </button>
                }
              />
            ) : loading ? (
              <ThreadSkeleton />
            ) : error ? (
              <EmptyState subtitle={error} />
            ) : thread.length === 0 ? (
              <EmptyState subtitle="No messages in this conversation yet." />
            ) : (
              thread.map((message) => (
                <MessageRenderer key={message.id} message={message} />
              ))
            )}
          </div>

          {selectedConversation && (
            <footer className="mw-input-bar">
              <button
                type="button"
                className="mw-icon-btn mw-icon-btn--circle"
                aria-label="Attach"
              >
                <Plus size={18} />
              </button>

              <div className="mw-input-pill">
                <input
                  type="text"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleSend();
                  }}
                  placeholder="Type a message"
                  dir="auto"
                  aria-label="Message"
                />
                <Smile
                  size={18}
                  className="mw-input-pill__emoji"
                  aria-hidden="true"
                />
              </div>

              <button
                type="button"
                className="mw-icon-btn"
                onClick={handleSend}
                disabled={!draft.trim()}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </footer>
          )}
        </section>
      </div>
    // </div>
  );
}
