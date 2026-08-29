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
      style={{ "--mw-avatar-bg": bg }}
    >
      {url ? <img src={url} alt="" /> : <span>{initial}</span>}
    </div>
  );
}
function getAvatarBackgroundClass(background) {
  const backgroundMap = {
    "#111111": "mw-avatar--dark",
    "#f6d3de": "mw-avatar--pink",
    "#f0d9d0": "mw-avatar--peach",
    "#e5e5e5": "mw-avatar--gray",
  };

  return backgroundMap[background] ?? "mw-avatar--default";
}