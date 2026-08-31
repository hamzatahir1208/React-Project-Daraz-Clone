export default function ReviewOptionsMenu({
  isNotHelpful,
  onToggleNotHelpful,
  onReportAbuse,
}) {
  return (
    <div className="rv-menu-options" role="menu">
      <button
        type="button"
        role="menuitem"
        className="rv-menu-option"
        onClick={onToggleNotHelpful}
      >
        {isNotHelpful ? 'Unmark as Not Helpful' : 'Mark as Not Helpful'}
      </button>
      <button
        type="button"
        role="menuitem"
        className="rv-menu-option"
        onClick={onReportAbuse}
      >
        Report Abuse
      </button>
    </div>
  );
}

