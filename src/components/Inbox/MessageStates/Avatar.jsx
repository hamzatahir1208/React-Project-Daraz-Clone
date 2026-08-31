export function Avatar({
  url,
  initial,
  bg = "#ddd",
  size = "md",
  shape = "rounded",
}) {
  return (
    <div
      className={`mw-avatar mw-avatar--${size} mw-avatar--${shape}`}
      style={{ backgroundColor: bg }}
    >
      {url ? <img src={url} alt="" /> : <span>{initial}</span>}
    </div>
  );
}
