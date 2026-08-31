import React, { useState, useEffect } from "react";
import "./Footer.css";
import verifiedBy from "../../assets/verified-by.png";
import { getFooterData } from "../../services/footerService";
import { EXTERNAL_URLS } from "../../constants";
import { messagesIcon } from "../../assets/icons";
import { MessageModal } from "../../components";

function CategoryLinkList({
  group,
  marginClass = "lzd-footer-categoty-margin",
}) {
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
          {link.id !== lastId ? ", " : null}
        </React.Fragment>
      ))}
    </>
  );
}

function SeoSection({ section }) {
  if (section.type === "heading-paragraph") {
    return (
      <div className="lzd-footer-about lzd-footer-third-new">
        <h1 className={section.headingClass}>{section.heading}</h1>
        <p>{section.paragraph}</p>
      </div>
    );
  }

  if (section.type === "paragraph") {
    return (
      <div className="lzd-footer-about lzd-footer-third-new">
        {section.content}
      </div>
    );
  }

  if (section.type === "heading-blocks") {
    return (
      <div className="lzd-footer-about lzd-footer-third-new">
        <h3 className="lzd-footer-title w-100 w-lg-auto">{section.heading}</h3>
        {section.blocks.map((block) => (
          <React.Fragment key={block.id}>
            <b className="fw-semibold">{block.title}</b>
            <br />
            <b className="seo-text">{block.text}</b>
            {block.id !== "seo-block-vendors" && (
              <>
                <br />
                <br />
              </>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (section.type === "blocks") {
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

export default function Footer({ isHomePage = false }) {
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

  const openMessageModal = () => setIsMessageModalOpen(true);
  const closeMessageModal = () => setIsMessageModalOpen(false);

  useEffect(() => {
    window.addEventListener("openChat", openMessageModal);
    return () => window.removeEventListener("openChat", openMessageModal);
  }, []);

  const {
    customerCareLinks,
    darazLinks,
    paymentMethods,
    internationalVentures,
    socialLinks,
    appStoreLinks,
    seoSections,
    categoryGroupsLeft,
    categoryGroupsRight,
  } = getFooterData();
  return (
    <footer className="new-desktop-footer daraz-pc-theme-style p-lg-0 p-3">
      {/* 1 */}
      <div className="footer-first">
        <div className="container p-3 p-lg-0">
          <div className="row g-0">
            <div className="col-lg-3 col-md-6">
              <h3 className="footer-title">Customer Care</h3>
              <ul className="footer-list">
                {customerCareLinks.map((link) => (
                  <li key={link.id} className="footer-li">
                    <a href={link.href}>{link.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-6">
              <h3 className="footer-title">Daraz</h3>
              <ul className="footer-list">
                {darazLinks.map((item) => (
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

            <div className="col-lg-6 col-md-12">
              <div className="lzd-footer-app-downloads">
                <div className="icon-logo-lazada-footer">
                  <img
                    src={EXTERNAL_URLS.FOOTER_DOWNLOAD_APP_LOGO}
                    alt="Download App"
                    className="w-h-100"
                  />
                </div>
                <div className="lzd-app-download-text">
                  <div className="title">Happy Shopping</div>
                  <div className="text">Download App</div>
                </div>
                <div className="store-links ms-0 ms-lg-4">
                  {appStoreLinks.map((store) => (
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
      <div className="footer-second px-6">
        <div className="container p-0 d-flex align-item-center footer-second-row">
          <div className="px-lg-0 px-3">
            <h3 className="lzd-footer-h3">Payment Methods</h3>
            <div className="payment-card-list">
              {paymentMethods.map((pm) => (
                <span key={pm.id} className="lzd-icon-payment-daraz">
                  <img src={pm.src} alt={pm.alt} />
                </span>
              ))}
            </div>
          </div>
          <div className="px-lg-0 px-3">
            <h3 className="lzd-footer-h3">Verified by</h3>
            <div className="lzd-footer-verified-item">
              <img src={verifiedBy} alt="Verified by Daraz" />
            </div>
          </div>
        </div>
      </div>

      {/* 3 */}
      {isHomePage && (
        <div className="footer-third">
          <div className="lzd-footer-inner px-6">
            <div className="row g-0">
              <div className="col-lg-6 lzd-footer-left">
                {seoSections.map((section) => (
                  <SeoSection key={section.id} section={section} />
                ))}
              </div>

              <div className="col-lg-3">
                <div className="lzd-footer-top-category lzd-footer-category-left">
                  <h3 className="lzd-footer-title w-100 w-lg-auto">
                    Top Categories &amp; Brands
                  </h3>
                  {categoryGroupsLeft.map((group) => (
                    <CategoryLinkList key={group.id} group={group} />
                  ))}
                  <div className="lzd-footer-categoty-border" />
                </div>
              </div>

              <div className="col-lg-3">
                <div className="lzd-footer-top-category lzd-footer-category-right">
                  {categoryGroupsRight.map((group) => (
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
        <div className="row g-0 px-6">
          <div className="col-lg-6 col-12 px-lg-0 px-3">
            <h3 className="lzd-footer-title w-100 w-lg-auto">
              Daraz International
            </h3>
            <div className="lzd-footer-venture-list">
              {internationalVentures.map((country) => (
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
                  <span className="lzd-footer-country-text">
                    {country.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-3 col-6 pt-lg-0 pt-3 px-lg-0 px-3">
            <h3 className="lzd-footer-title w-100 w-lg-auto">Follow Us</h3>
            <div className="lzd-follow-us-icon-list">
              {socialLinks.map((social) => (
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

          <div className="col-lg-3 col-6 pt-lg-0 pt-3 px-lg-0 px-3">
            <div className="lzd-footer-copyright">&copy; Daraz 2026</div>
          </div>
        </div>
      </div>

      <div
        tabIndex={0}
        className={`im-app im-app-mod ${isMessageModalOpen ? "d-none" : ""}`}
      >
        <button className="im-app-btn" type="button" onClick={openMessageModal}>
          <div className="button-mod-box">
            <img src={messagesIcon} alt="Messages" />
            <div className="im-app-title">Messages</div>
          </div>
        </button>
      </div>

      <MessageModal
        isMessageModalOpen={isMessageModalOpen}
        onClose={closeMessageModal}
      />
    </footer>
  );
}
