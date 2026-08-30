import { useState, useEffect } from 'react';
import { SECTIONS } from '../../constants';
import './NavToTop.css';

const NAV_TO_TOP = {
  SHOW_THRESHOLD: 200,
  VIEWPORT_MID_DIVISOR: 3,
  RECT_BOTTOM_MIN: 100,
  SCROLL_OFFSET: 80,
};

const navItems = [
  { id: SECTIONS.FLASH_SALE, label: 'Flash Sale', icon: 'bi-fire' },
  { id: SECTIONS.CATEGORIES, label: 'Categories', icon: 'bi-grid-3x3-gap-fill' },
  { id: SECTIONS.JUST_FOR_YOU, label: 'Just For You', icon: 'bi-person' },
];

const NavToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      
      setIsVisible(scrollPosition > NAV_TO_TOP.SHOW_THRESHOLD);

      let currentActive = '';
      const viewportMid = window.innerHeight / NAV_TO_TOP.VIEWPORT_MID_DIVISOR;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= viewportMid && rect.bottom >= NAV_TO_TOP.RECT_BOTTOM_MIN) {
            currentActive = item.id;
          }
        }
      }

      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = NAV_TO_TOP.SCROLL_OFFSET;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleSectionClick = (id) => () => {
    scrollToSection(id);
  };

  return (
    <div className={`hp-pc-lift-nav-container ${isVisible ? 'show' : ''} d-lg-block d-none`}>
      <div className="scroll-to-top-box" onClick={scrollToTop}>
        <div className="hp-pc-lift-nav-text">
          <i className="bi bi-chevron-up arrow-up"></i>
        </div>
      </div>
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        
        return (
          <div
            key={item.id}
            className={`hp-pc-lift-nav-box ${isActive ? 'active' : ''}`}
            onClick={handleSectionClick(item.id)}
          >
            <div className="hp-pc-lift-nav-text">
              <i className={`bi ${item.icon} icon-margin`}></i>
              <span className="hovered-text">{item.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NavToTop;
