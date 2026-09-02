import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Mail, Plus, Send, Smile, X } from "lucide-react";
import { Avatar } from "./MessageStates/Avatar";
import { EmptyState, ListSkeleton, ThreadSkeleton } from "./MessageStates/Skeleton";
import { MessageRenderer } from "./MessageStates/MessageRenderer";
import { messagesEmptyIcon } from '../../assets/icons';
import { AUTH_STATES } from "../../constants";
import { getMessagesData, sendProductToSeller } from "../../services/chatService";
import { useAuth } from "../../context";
import "./MessageModal.css";
import { useDispatch } from "react-redux";
import { openAuthModal } from "../../features/ui/uiSlice";
import { MODAL_MODES } from "../../constants";
import { inboxIcon } from "../../assets/icons";


const getAuthState = (isAuthenticated) =>
  isAuthenticated ? AUTH_STATES.AUTHENTICATED : AUTH_STATES.GUEST;

const stripProductActionMessages = (msgs = []) =>
  msgs.filter((m) => m.type !== "send_product_action");

const normalizeMessagesData = (data) => {
  const messagesById = {};
  if (data.messagesById) {
    Object.entries(data.messagesById).forEach(([id, msgs]) => {
      messagesById[id] = stripProductActionMessages(msgs);
    });
  }
  return {
    conversations: data.conversations ?? [],
    messagesById,
  };
};

const buildNewConversation = (seller, id) => ({
  id,
  name: seller.name,
  avatarUrl: seller.avatarUrl || null,
  avatarInitial: seller.name?.charAt(0),
  lastMessage: "Start a conversation",
  lastMessageTime: "Just now",
  unreadCount: 0,
});

const buildProductActionMessage = (product) => ({
  id: `transient-${Date.now()}`,
  type: "send_product_action",
  sender: "seller",
  content: {
    productId: product.id,
    title: product.title,
    image: product.image || (product.images && product.images[0]),
    price: product.discountPrice ? `Rs. ${product.discountPrice}` : `Rs. ${product.price}`,
    originalPrice: product.discountPrice ? `Rs. ${product.price}` : "",
    discountLabel: product.discountPercent ? `${product.discountPercent}%` : "",
    buttonLabel: "Send Product",
  },
});

const buildTextMessage = (text) => ({
  id: `local-${crypto.randomUUID()}`,
  type: "text",
  sender: "user",
  content: { message: text },
});

// generic immutable "update the thread for one conversation id"
const withThreadUpdate = (messagesById, id, updater) => ({
  ...messagesById,
  [id]: updater(messagesById[id] ?? []),
});

/* Small presentational sub-component */

function ConversationListItem({ conversation, isActive, onSelect }) {
  return (
    <button
      type="button"
      className={`mw-list-item${isActive ? " mw-list-item--active" : ""}`}
      onClick={onSelect}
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
          <span className="mw-list-item__name">{conversation.name}</span>
          <span className="mw-list-item__time">{conversation.lastMessageTime}</span>
        </div>

        <div className="mw-list-item__row">
          <span className="mw-list-item__preview">{conversation.lastMessage}</span>

          {conversation.unreadCount > 0 && (
            <span className="mw-badge">{conversation.unreadCount}</span>
          )}
        </div>
      </div>
    </button>
  );
}

function ConversationListBody({
  authState,
  loading,
  error,
  conversations,
  selectedId,
  onSelect,
}) {
  if (authState === AUTH_STATES.GUEST) return <EmptyState />;
  if (loading) return <ListSkeleton />;
  if (error) return <EmptyState subtitle={error} />;

  if (conversations.length === 0) {
    return (
      <EmptyState
        icon={<Mail size={40} strokeWidth={1.5} />}
        subtitle="Once you start a new conversation, you'll see it listed here."
      />
    );
  }

  return conversations.map((conversation) => (
    <ConversationListItem
      key={conversation.id}
      conversation={conversation}
      isActive={conversation.id === selectedId}
      onSelect={() => onSelect(conversation.id)}
    />
  ));
}

function ChatHeader({ selectedConversation, onBack, onClose }) {
  return (
    <header className="mw-chat-header">
      {selectedConversation && (
        <button
          type="button"
          className="mw-icon-btn mw-only-mobile"
          onClick={onBack}
          aria-label="Back to conversations"
        >
          <ArrowLeft size={18} />
        </button>
      )}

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
  );
}

function ChatThreadBody({ selectedConversation, loading, error, thread, onAction }) {
  if (!selectedConversation) {
    const dispatch = useDispatch();
    return (
      <EmptyState
        icon={<img src={inboxIcon} alt="" />}
        title="Use the App for exclusive offers!"
        subtitle="Once you start a new conversation, you'll see it listed here."
        bottomSection={
          <button
            type="button"
            className="mw-link-button"
            onClick={() => dispatch(openAuthModal({ modalMode: MODAL_MODES.LOGIN }))}
          >
            Login /Sign up
          </button>
        }
      />
    );
  }

  if (loading) return <ThreadSkeleton />;
  if (error) return <EmptyState subtitle={error} />;
  if (thread.length === 0) {
    return <EmptyState subtitle="No messages in this conversation yet." />;
  }

  return thread.map((message) => (
    <MessageRenderer key={message.id} message={message} onAction={onAction} />
  ));
}

function MessageInputBar({ draft, onChange, onKeyDown, onSend }) {
  return (
    <footer className="mw-input-bar">
      <button type="button" className="mw-icon-btn mw-icon-btn--circle" aria-label="Attach">
        <Plus size={18} />
      </button>

      <div className="mw-input-pill">
        <input
          type="text"
          value={draft}
          onChange={onChange}
          onKeyDown={onKeyDown}
          placeholder="Type a message"
          dir="auto"
          aria-label="Message"
        />
        <Smile size={18} className="mw-input-pill__emoji" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="mw-icon-btn"
        onClick={onSend}
        disabled={!draft.trim()}
        aria-label="Send message"
      >
        <Send size={18} />
      </button>
    </footer>
  );
}

/* Main component */

export default function MessagesWidget({
  isMessageModalOpen = false,
  onClose,
}) {
  const { isAuthenticated } = useAuth();
  const authState = getAuthState(isAuthenticated);

  const [conversations, setConversations] = useState([]);
  const [messagesById, setMessagesById] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const threadRef = useRef(null);

  const selectedConversation = useMemo(
    () => conversations.find(({ id }) => id === selectedId) ?? null,
    [conversations, selectedId, authState]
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
      const { conversations: nextConversations, messagesById: nextMessagesById } =
        normalizeMessagesData(data);

      setConversations((prevConvs) => {
        // preserve transient conversations that aren't in the fetched data
        const prevTransient = prevConvs.filter(c => !nextConversations.find(nc => nc.id === c.id));
        const combinedConvs = [...prevTransient, ...nextConversations];

        setMessagesById((prevMsgs) => {
          const combinedMsgs = { ...nextMessagesById };

          // preserve transient product cards in fetched conversations
          Object.keys(combinedMsgs).forEach(id => {
            const transientMsg = (prevMsgs[id] || []).find(m => m.type === "send_product_action");
            if (transientMsg) {
              combinedMsgs[id] = [...combinedMsgs[id], transientMsg];
            }
          });

          // preserve messages for transient conversations
          prevTransient.forEach(c => {
            combinedMsgs[c.id] = prevMsgs[c.id] || [];
          });

          return combinedMsgs;
        });

        setSelectedId((currentId) => {
          const hasCurrent = combinedConvs.some(({ id }) => id === currentId);
          return hasCurrent ? currentId : combinedConvs[0]?.id ?? null;
        });

        return combinedConvs;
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
    if (isMessageModalOpen && authState === AUTH_STATES.AUTHENTICATED) {
      loadMessages();
    } else {
      setConversations([]);
      setMessagesById({});
      setSelectedId(null);
    }
  }, [authState, isMessageModalOpen, loadMessages]);

  useEffect(() => {
    if (!threadRef.current) return;

    threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [selectedId, thread.length]);

  useEffect(() => {
    const handleOpenChat = (event) => {
      const { seller, product } = event.detail;
      if (!seller) return;

      const existingConv = conversations.find(
        (c) => c.name === seller.name || c.id === seller.id
      );
      const convIdToUse = existingConv ? existingConv.id : `conv-${Date.now()}`;

      if (!existingConv) {
        // Create a temporary conversation for the new seller
        const newConv = buildNewConversation(seller, convIdToUse);
        setConversations((prev) => [newConv, ...prev]);
        setMessagesById((prev) => ({ ...prev, [convIdToUse]: [] }));
      }

      setSelectedId(convIdToUse);

      // inject the transient "Send Product" action card into the thread
      if (product) {
        setMessagesById((currentMessages) => {
          const currentThread = currentMessages[convIdToUse] ?? [];
          const lastMsg = currentThread[currentThread.length - 1];

          if (
            lastMsg &&
            lastMsg.type === "send_product_action" &&
            lastMsg.content.productId === product.id
          ) {
            return currentMessages;
          }

          return withThreadUpdate(currentMessages, convIdToUse, (t) => [
            ...t,
            buildProductActionMessage(product),
          ]);
        });
      }
    };

    window.addEventListener('openChat', handleOpenChat);
    return () => window.removeEventListener('openChat', handleOpenChat);
  }, [conversations]);

  const handleSelect = (id) => {
    setSelectedId(id);
    setDraft("");
  };

  const handleBackToList = () => {
    setSelectedId(null);
    setDraft("");
  };

  const handleAction = async (actionType, message) => {
    if (actionType === 'send_product' && selectedId) {
      setMessagesById((currentMessages) =>
        withThreadUpdate(currentMessages, selectedId, (t) =>
          t.filter((m) => m.id !== message.id)
        )
      );

      // Call the mock backend service to send it
      const response = await sendProductToSeller(selectedId, message.content.productId, message.content);

      if (response.success) {
        // Add the returned permanent product card message
        setMessagesById((currentMessages) =>
          withThreadUpdate(currentMessages, selectedId, (t) => [...t, response.message])
        );
      }
    }
  };

  const handleSend = () => {
    const messageText = draft.trim();

    if (!messageText || !selectedId) return;

    setMessagesById((currentMessages) =>
      withThreadUpdate(currentMessages, selectedId, (t) => [
        ...t,
        buildTextMessage(messageText),
      ])
    );

    setDraft("");
  };

  const handleDraftChange = (event) => setDraft(event.target.value);
  const handleDraftKeyDown = (event) => {
    if (event.key === "Enter") handleSend();
  };

  if (!isMessageModalOpen) return null;

  return (
    <div
      className={`mw-modal${selectedId || authState === AUTH_STATES.GUEST ? " mw-modal--chat-active" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Messages"
    >
      <aside className="mw-list-panel">
        <header className="mw-list-header">
          <img src={messagesEmptyIcon} alt="Messages" />
          <div className="mw-app-title">Messages</div>
        </header>

        <div className="mw-list-body bg-empty-state">
          <ConversationListBody
            authState={authState}
            loading={loading}
            error={error}
            conversations={conversations}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        </div>
      </aside>

      <section className="mw-chat-panel">
        <ChatHeader
          selectedConversation={selectedConversation}
          onBack={handleBackToList}
          onClose={onClose}
        />

        <div className="mw-thread" ref={threadRef}>
          <ChatThreadBody
            selectedConversation={selectedConversation}
            loading={loading}
            error={error}
            thread={thread}
            onAction={handleAction}
          />
        </div>

        {selectedConversation && (
          <MessageInputBar
            draft={draft}
            onChange={handleDraftChange}
            onKeyDown={handleDraftKeyDown}
            onSend={handleSend}
          />
        )}
      </section>
    </div>
  );
}
