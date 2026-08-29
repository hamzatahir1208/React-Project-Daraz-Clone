const FILTER_OPTIONS = [
  { value: 'all', label: 'All stars', triggerLabel: 'All star' },
  { value: 5, label: '5 star' },
  { value: 4, label: '4 star' },
  { value: 3, label: '3 star' },
  { value: 2, label: '2 star' },
  { value: 1, label: '1 star' },
];

export default function FilterMenu({ selectedValue, onSelect }) {
  return (
    <div className="rv-menu-options" role="menu">
      {FILTER_OPTIONS.map((option) => (
        <button
          type="button"
          role="menuitemradio"
          aria-checked={selectedValue === option.value}
          className={`rv-menu-option ${selectedValue === option.value ? 'rv-menu-option-active' : ''}`}
          key={option.value}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
