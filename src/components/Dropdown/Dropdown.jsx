import { useState } from 'react';
import './Dropdown.css';

const getVisibleLevels = (items, activePath, level = 0) => {
  if (!items.length) return [];

  const levels = [items];
  const activeItem = items.find((item) => item.id === activePath[level]);

  if (activeItem?.children?.length) {
    levels.push(...getVisibleLevels(activeItem.children, activePath, level + 1));
  }

  return levels;
};

const Dropdown = ({ label, items = [], onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePath, setActivePath] = useState([]);

  const openMenu = () => setIsOpen(true);

  const closeMenu = () => {
    setIsOpen(false);
    setActivePath([]);
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      closeMenu();
    }
  };

  const activateItem = (item, level) => {
    setActivePath((currentPath) => [
      ...currentPath.slice(0, level),
      item.id,
    ]);
  };

  const executeItemClick = (item, level) => {
    if (item.children?.length) {
      activateItem(item, level);
      return;
    }

    onSelect?.(item);
    closeMenu();
  };

  const handleItemInteraction = (item, level) => () => activateItem(item, level);
  const handleItemSelect = (item, level) => () => executeItemClick(item, level);

  const visibleLevels = getVisibleLevels(items, activePath);

  return (
    <div
      className="custom-nav-category-container"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
      onBlur={handleBlur}
    >
      <button
        type="button"
        className={`custom-nav-category-label ${isOpen ? 'active' : ''}`}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onFocus={openMenu}
        onClick={openMenu}
      >
        <span className="text">{label}</span>
        <span className="icon" aria-hidden="true">
          <i className={`bi ${isOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`} />
        </span>
      </button>

      {isOpen && items.length > 0 && (
        <div className="custom-menu-dropdown">
          <div className="menu-wrapper">
            {visibleLevels.map((levelItems, level) => (
              <ul
                className={`menu-level ${level === 0 ? 'root-list' : 'sub-list'}`}
                key={`menu-level-${level}`}
                role="menu"
                style={{ '--menu-level': level }}
              >
                {levelItems.map((item) => {
                  const isActive = activePath[level] === item.id;
                  const hasChildren = item.children?.length > 0;

                  return (
                    <li
                      className={`menu-item ${isActive ? 'active' : ''}`}
                      key={item.id}
                      role="none"
                      onMouseEnter={handleItemInteraction(item, level)}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onFocus={handleItemInteraction(item, level)}
                        onClick={handleItemSelect(item, level)}
                      >
                        <span>{item.label}</span>
                        {hasChildren && isActive && (
                          <span className="arrow" aria-hidden="true">
                            <i className="bi bi-chevron-right" />
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
