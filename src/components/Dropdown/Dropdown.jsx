import { useEffect, useState } from 'react';
import './Dropdown.css';
import { LogsIcon } from 'lucide-react';

const MOBILE_BREAKPOINT = 768;

const useIsMobile = (breakpoint = MOBILE_BREAKPOINT) => {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(`(max-width: ${breakpoint}px)`).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handleChange = (e) => setIsMobile(e.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [breakpoint]);

  return isMobile;
};

// --- Large screen flyout dropdown ---
const getVisibleLevels = (items, activePath, level = 0) => {
  if (!items.length) return [];

  const levels = [items];
  const activeItem = items.find((item) => item.id === activePath[level]);

  if (activeItem?.children?.length) {
    levels.push(...getVisibleLevels(activeItem.children, activePath, level + 1));
  }

  return levels;
};

// --- Small screen recursive accordion ---
const AccordionMenu = ({ items, activePath, onItemClick, level = 0 }) => {
  if (!items?.length) return null;

  return (
    <ul
      className={`accordion-menu ${level > 0 ? 'accordion-sub-menu' : ''}`}
      role="menu"
      style={{ '--menu-level': level }}
    >
      {items.map((item) => {
        const hasChildren = item.children?.length > 0;
        const isOpen = activePath[level] === item.id;

        return (
          <li
            key={item.id}
            className={`accordion-item ${isOpen ? 'active' : ''}`}
            role="none"
          >
            <button
              type="button"
              role="menuitem"
              aria-expanded={hasChildren ? isOpen : undefined}
              onClick={() => onItemClick(item, level)}
            >
              <span>{item.label}</span>
              {hasChildren && (
                <span className="accordion-arrow" aria-hidden="true">
                  <i className={`bi ${isOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`} />
                </span>
              )}
            </button>

            {hasChildren && isOpen && (
              <AccordionMenu
                items={item.children}
                activePath={activePath}
                onItemClick={onItemClick}
                level={level + 1}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
};

const Dropdown = ({ label, items = [], onSelect }) => {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [activePath, setActivePath] = useState([]);

  const openMenu = () => setIsOpen(true);
  const toggleMenu = () => setIsOpen((prev) => !prev);

  const closeMenu = () => {
    setIsOpen(false);
    setActivePath([]);
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      closeMenu();
    }
  };

  // --- Large screen handlers ---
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

  // --- Small screen accordion handler ---
  const handleAccordionItemClick = (item, level) => {
    if (item.children?.length) {
      setActivePath((currentPath) => {
        if (currentPath[level] === item.id) {
          return currentPath.slice(0, level);
        }
        return [...currentPath.slice(0, level), item.id];
      });
      return;
    }

    onSelect?.(item);
    closeMenu();
  };

  const visibleLevels = getVisibleLevels(items, activePath);

  return (
    <div
      className="custom-nav-category-container"
      onMouseEnter={isMobile ? undefined : openMenu}
      onMouseLeave={isMobile ? undefined : closeMenu}
      onBlur={handleBlur}
    >
      <button
        type="button"
        className={`custom-nav-category-label ${isOpen ? 'active' : ''}`}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onFocus={isMobile ? undefined : openMenu}
        onClick={toggleMenu}
      >
        <span className="text">{label}</span>
        <span className="icon" aria-hidden="true">
          <i className={`bi ${isOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`} />
        </span>
      </button>

      {isOpen && items.length > 0 && (
        isMobile ? (
          <div className="custom-menu-dropdown custom-menu-dropdown--accordion">
            <AccordionMenu
              items={items}
              activePath={activePath}
              onItemClick={handleAccordionItemClick}
            />
          </div>
        ) : (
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
        )
      )}
    </div>
  );
};

export default Dropdown;