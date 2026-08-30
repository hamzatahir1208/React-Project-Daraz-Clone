import { Avatar } from "./Avatar";
import { CheckCheck } from "lucide-react";

export function MessageRenderer({ message, onAction }) {
  const isUser = message.sender === "user";

  switch (message.type) {
    case "text":
      return (
        <div className={`mw-row${isUser ? " mw-row--user" : ""}`}>
          {!isUser && (
            <Avatar initial="S" bg="#e5e5e5" size="sm" shape="circle" />
          )}
          <div
            className={`mw-bubble${isUser ? " mw-bubble--user" : ""}`}
            dir="auto"
          >
            {message.content?.message}
          </div>
        </div>
      );

    case "product_card":
      return <ProductCardMessage message={message} />;

    case "notice":
      return (
        <div className="mw-notice">
          <div className="mw-notice__title">
            <span className="mw-notice__line" />
            {message.content?.title}
            <span className="mw-notice__line" />
          </div>
          <p>{message.content?.message}</p>
        </div>
      );

    case "system_text":
      return (
        <div className="mw-system-text">{message.content?.message}</div>
      );

    case "send_product_action":
      return <SendProductAction message={message} onAction={onAction} />;

    default:
      return null;
  }
}


function ProductCardMessage({ message }) {
  const content = message.content ?? {};

  return (
    <div className="mw-row mw-row--user">
      <div className="mw-card">
        <div className="mw-card__header">Product Information</div>

        <div className="mw-card__body">
          <div className="mw-card__thumb">
            {content.image ? (
              <img src={content.image} alt={content.title ?? "Product"} />
            ) : (
              <div className="mw-thumb-placeholder" aria-hidden="true" />
            )}
          </div>

          <div className="mw-card__info">
            <p className="mw-card__title" dir="rtl">
              {content.title}
            </p>

            <div className="mw-card__price-row">
              <span className="mw-card__price">{content.price}</span>
              <span className="mw-card__original-price">
                {content.originalPrice}
              </span>
              <span className="mw-card__discount">
                {content.discountLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <Avatar initial="U" bg="#f0d9d0" size="sm" shape="circle" />

      {message.status && (
        <span className="mw-status">
          <CheckCheck size={12} aria-hidden="true" />
          {message.status}
        </span>
      )}
    </div>
  );
}

function SendProductAction({ message, onAction }) {
  const content = message.content ?? {};

  const handleSend = () => {
    if (onAction) {
      onAction('send_product', message);
    }
  };

  return (
    <div className="mw-row">
      <div className="mw-action-card">
        <div className="mw-action-card__banner">
          <div className="mw-thumb-placeholder mw-thumb-placeholder--sm">
            {content.image && (
              <img src={content.image} alt={content.title ?? "Product"} />
            )}
          </div>

          <div>
            <p dir="rtl">{content.title}</p>
            <strong>{content.price}</strong>
          </div>
        </div>

        <button type="button" className="mw-action-card__btn" onClick={handleSend}>
          {content.buttonLabel}
        </button>
      </div>
    </div>
  );
}
