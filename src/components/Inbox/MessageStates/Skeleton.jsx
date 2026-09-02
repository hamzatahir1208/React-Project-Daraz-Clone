
export function EmptyState({ icon, title, subtitle, bottomSection }) {
  return (
    <>
    <div className="mw-empty">
      {icon && <div className="mw-empty-icon">{icon}</div>}
      {title && <span className="mw-link mw-empty-title">{title}</span>}
      {subtitle && <p className="mw-empty-subtitle">{subtitle}</p>}
    </div>
    <div className="mw-box">
      {bottomSection}
    </div>
    </>
  );
} 

export function ListSkeleton() {
  return (
    <div className="mw-skel-list" aria-label="Loading conversations">
      {Array.from({ length: 4 }, (_, index) => (
        <div className="mw-skel-item" key={index}>
          <div className="skeleton-dummy skeleton-dummy--avatar" />
          <div className="mw-skel-item__content">
            <div className="skeleton-dummy skeleton-dummy--name" />
            <div className="skeleton-dummy skeleton-dummy--preview" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ThreadSkeleton() {
  return (
    <div className="mw-skel-thread" aria-label="Loading messages">
      {Array.from({ length: 3 }, (_, index) => (
        <div
          className={`skeleton-dummy skeleton-dummy--message skeleton-dummy--message-${index + 1}`}
          key={index}
        />
      ))}
    </div>
  );
}