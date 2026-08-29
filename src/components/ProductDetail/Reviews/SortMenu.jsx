const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'recent', label: 'Recent' },
  { value: 'rating-high', label: 'Rating: High to Low' },
  { value: 'rating-low', label: 'Rating: Low to High' },
];

export default function SortMenu({ selectedValue, onSelect }) {
  return (
    <div className="rv-menu-options" role="menu">
      {SORT_OPTIONS.map((option) => (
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
