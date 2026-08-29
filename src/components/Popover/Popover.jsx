import { cloneElement, isValidElement, useEffect, useId, useRef } from 'react';
import './Popover.css';

export default function Popover({
  trigger,
  children,
  isOpen,
  onOpen,
  onClose,
  className = '',
  contentClassName = '',
}) {
  const popoverRef = useRef(null);
  const contentId = useId();

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (!popoverRef.current?.contains(event.target)) {
        onClose();
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleTriggerClick = (event) => {
    trigger.props.onClick?.(event);

    if (!event.defaultPrevented) {
      if (isOpen) {
        onClose();
      } else {
        onOpen();
      }
    }
  };

  const triggerElement = isValidElement(trigger)
    ? cloneElement(trigger, {
      'aria-controls': contentId,
      'aria-expanded': isOpen,
      'aria-haspopup': 'dialog',
      onClick: handleTriggerClick,
    })
    : trigger;

  return (
    <span ref={popoverRef} className={`popover-wrapper ${className}`.trim()}>
      {triggerElement}
      <div
        id={contentId}
        role="dialog"
        aria-hidden={!isOpen}
        className={`popover-content ${isOpen ? 'popover-content-open' : ''} ${contentClassName}`.trim()}
      >
        {children}
      </div>
    </span>
  );
}
