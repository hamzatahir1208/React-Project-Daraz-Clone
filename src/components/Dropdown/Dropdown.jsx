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

  const closeMenu = () => {
    setIsOpen(false);
    setActivePath([]);
  };

  const activateItem = (item, level) => {
    setActivePath((currentPath) => [
      ...currentPath.slice(0, level),
      item.id,
    ]);
  };

  const handleItemClick = (item, level) => {
    if (item.children?.length) {
      activateItem(item, level);
      return;
    }

    onSelect?.(item);
    closeMenu();
  };

  const visibleLevels = getVisibleLevels(items, activePath);

  return (
    <div
      className="custom-nav-category-container"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={closeMenu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <button
        type="button"
        className={`custom-nav-category-label ${isOpen ? 'active' : ''}`}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onFocus={() => setIsOpen(true)}
        onClick={() => setIsOpen(true)}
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
                      onMouseEnter={() => activateItem(item, level)}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onFocus={() => activateItem(item, level)}
                        onClick={() => handleItemClick(item, level)}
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
