import React from 'react';
import './Footer.css';
import verifiedBy from '../../assets/verified-by.png';
import {CUSTOMER_CARE_LINKS, DARAZ_LINKS, PAYMENT_METHODS, INTERNATIONAL_VENTURES, SOCIAL_LINKS, APP_STORE_LINKS, 
    SEO_SECTIONS,CATEGORY_GROUPS_LEFT, CATEGORY_GROUPS_RIGHT } from '../../data/footer';

function CategoryLinkList({ group, marginClass = 'lzd-footer-categoty-margin' }) {
  const lastId = group.links[group.links.length - 1]?.id;

  return (
    <>
      <div className={marginClass} />
      <h4 className="lzd-footer-title-small">
        <span className="lzd-footer-title-small">{group.title}</span>
      </h4>
      {group.links.map((link) => (
        <React.Fragment key={link.id}>
          <a className="lzd-footer-category-tag" href={link.href}>
            {link.title}
          </a>
          {link.id !== lastId ? ', ' : null}
        </React.Fragment>
      ))}
    </>
  );
}

function SeoSection({ section }) {
  if (section.type === 'heading-paragraph') {
    return (
      <div className="lzd-footer-about lzd-footer-third-new">
        <h1 className={section.headingClass}>{section.heading}</h1>
        <p>{section.paragraph}</p>
      </div>
    );
  }

  if (section.type === 'paragraph') {
    return (
      <div className="lzd-footer-about lzd-footer-third-new">
        {section.content}
      </div>
    );
  }

  if (section.type === 'heading-blocks') {
    return (
      <div className="lzd-footer-about lzd-footer-third-new">
        <h3 className="lzd-footer-title">{section.heading}</h3>
        {section.blocks.map((block) => (
          <React.Fragment key={block.id}>
            <b className="fw-semibold">{block.title}</b>
            <br />
            {block.text}
            <br />
            <br />
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (section.type === 'blocks') {
    return (
      <div className="lzd-footer-about lzd-footer-third-new">
        {section.blocks.map((block) => (
          <React.Fragment key={block.id}>
            <b className="fw-semibold">{block.title}</b>
            <br />
            {block.text}
            <br />
            <br />
          </React.Fragment>
        ))}
      </div>
    );
  }

  return null;
}

export default function Footer({ isHomePage = true }) {
  return (
    <footer className="new-desktop-footer daraz-pc-theme-style">
      {/* 1 */}
      <div className="footer-first">
        <div className="container p-0">
          <div className="row g-0">
            <div className="col-3">
              <h3 className="footer-title">Customer Care</h3>
              <ul className="footer-list">
                {CUSTOMER_CARE_LINKS.map((link) => (
                  <li key={link.id} className="footer-li">
                    <a href={link.href}>{link.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-3">
              <h3 className="footer-title">Daraz</h3>
              <ul className="footer-list">
                {DARAZ_LINKS.map((item) => (
                  <li key={item.id} className="footer-li">
                    {item.isText ? (
                      <span>{item.title}</span>
                    ) : (
                      <a href={item.href}>{item.title}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-6">
              <div className="lzd-footer-app-downloads">
                <div className="icon-logo-lazada-footer">
                  <img
                    src="https://img.lazcdn.com/us/domino/e07f9602-da7e-4d31-9c4f-df69a2e95325_PK-60-60.png"
                    alt="Download App"
                    className="w-h-100"
                  />
                </div>
                <div className="lzd-app-download-text">
                  <div className="title">Happy Shopping</div>
                  <div className="text">Download App</div>
                </div>
                <div className="store-links">
                  {APP_STORE_LINKS.map((store) => (
                    <a
                      key={store.id}
                      className={store.className}
                      href={store.href}
                      aria-label={store.ariaLabel}
                    >
                      <img
                        src={store.src}
                        alt={store.alt}
                        className="w-h-100"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2 */}
      <div className="footer-second">
        <div className="container p-0">
          <div className="row g-0">
            <div className="col-4">
              <h3 className="lzd-footer-h3">Payment Methods</h3>
              <div className="payment-card-list">
                {PAYMENT_METHODS.map((pm) => (
                  <span key={pm.id} className="lzd-icon-payment-daraz">
                    <img src={pm.src} alt={pm.alt} />
                  </span>
                ))}
              </div>
            </div>
            <div className="col-4">
              <h3 className="lzd-footer-h3">Verified by</h3>
              <div className="lzd-footer-verified-item">
                <img src={verifiedBy} alt="Verified by Daraz" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 */}
      {isHomePage && (
        <div className="footer-third">
          <div className="lzd-footer-inner px-6">
            <div className="row g-0">
              {/* LEFT – SEO content */}
              <div className="col-lg-6 lzd-footer-left">
                {SEO_SECTIONS.map((section) => (
                  <SeoSection key={section.id} section={section} />
                ))}
              </div>

              {/* MIDDLE – Top Categories & Brands */}
              <div className="col-lg-3">
                <div className="lzd-footer-top-category lzd-footer-category-left">
                  <h3 className="lzd-footer-title">Top Categories &amp; Brands</h3>
                  {CATEGORY_GROUPS_LEFT.map((group) => (
                    <CategoryLinkList key={group.id} group={group} />
                  ))}
                  <div className="lzd-footer-categoty-border" />
                </div>
              </div>

              <div className="col-lg-3">
                <div className="lzd-footer-top-category lzd-footer-category-right">
                  {CATEGORY_GROUPS_RIGHT.map((group) => (
                    <CategoryLinkList
                      key={group.id}
                      group={group}
                      marginClass="lzd-footer-tag-margin"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4 */}
      <div className="footer-fourth">
        <div className="container p-0">
          <div className="row g-0 align-items-center">
            <div className="col-6">
              <h3 className="lzd-footer-title">Daraz International</h3>
              <div className="lzd-footer-venture-list">
                {INTERNATIONAL_VENTURES.map((country) => (
                  <a
                    key={country.id}
                    href={country.href}
                    className="lzd-footer-country-with-text"
                  >
                    <img
                      src={country.img}
                      alt={country.name}
                      className="lzd-footer-country-image"
                    />
                    <span className="lzd-footer-country-text">{country.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="col-3">
              <h3 className="lzd-footer-title">Follow Us</h3>
              <div className="lzd-follow-us-icon-list">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    className="lzd-follow-us-icon-daraz"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src={social.src} alt={social.alt} />
                  </a>
                ))}
              </div>
            </div>

            <div className="col-3">
              <div className="lzd-footer-copyright">&copy; Daraz 2026</div>
            </div>
          </div>
        </div>
      </div>

      <div tabIndex={0} className="im-app im-app-mod">
        <button className="im-app-btn" type="button">
          <div className="button-mod-box">
            <img src="/icons/messages.svg" alt="" />
            <div className="im-app-title">Messages</div>
          </div>
        </button>
      </div>
    </footer>
  );
}
