import React, { useState, useEffect } from 'react';
import { NAV_TO_TOP, SECTIONS } from '../../constants';
import './NavToTop.css';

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

      // Toggle visibility based on scroll depth
      if (scrollPosition > NAV_TO_TOP.SHOW_THRESHOLD) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Determine active section based on scroll position
      let currentActive = '';
      const viewportMid = window.innerHeight / NAV_TO_TOP.VIEWPORT_MID_DIVISOR;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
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

  return (
    <div className={`hp-pc-lift-nav-container ${isVisible ? 'show' : ''}`}>
      {/* Scroll-To-Top Button */}
      <div className="scroll-to-top-box" onClick={scrollToTop}>
        <div className="hp-pc-lift-nav-text">
          <i className="bi bi-chevron-up"></i>
        </div>
      </div>
      {/* Section Shortcut Buttons */}
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <div
            key={item.id}
            className={`hp-pc-lift-nav-box ${isActive ? 'active' : ''}`}
            onClick={() => scrollToSection(item.id)}
          >
            <div className="hp-pc-lift-nav-text">
              <i className={`bi ${item.icon}`}></i>
              <span className="hovered-text">{item.label}</span>
            </div>
          </div>
        );
      })}


    </div>
  );
};

export default NavToTop;
