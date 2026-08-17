import React from 'react';
import './Footer.css';

const CUSTOMER_CARE_LINKS = [
  'Help Center',
  'How to Buy',
  'Corporate & Bulk Purchasing',
  'Returns & Refunds',
  'Daraz Shop',
  'Contact Us',
  'Purchase Protection',
  'Daraz Pick up Points'
];

const DARAZ_LINKS = [
  { title: 'About Us', url: '#' },
  { title: 'Digital Payments', url: '#' },
  { title: 'Daraz Donates', url: '#' },
  { title: 'Daraz Blog', url: '#' },
  { title: 'Terms & Conditions', url: '#' },
  { title: 'Privacy Policy', url: '#' },
  { title: 'NTN Number : 4012118-6', isText: true },
  { title: 'STRN Number : 1700401211818', isText: true },
  { title: 'Online Shopping App', url: '#' },
  { title: 'Online Grocery Shopping', url: '#' },
  { title: 'Daraz Exclusive', url: '#' },
  { title: 'Daraz University', url: '#' },
  { title: 'Sell on Daraz', url: '#' },
  { title: 'Join Daraz Affiliate Program', url: '#' }
];

const PAYMENT_METHODS = [
  { alt: 'cod', src: 'https://img.lazcdn.com/us/domino/ee9913f8-8258-4382-b97e-e2047ce93012_PK-139-84.png' },
  { alt: 'visa', src: 'https://img.lazcdn.com/us/domino/78355368-8518-4b88-9f8e-e5751ee0863a_PK-140-84.png' },
  { alt: 'mastercard', src: 'https://img.lazcdn.com/us/domino/5ba8a652-1445-45cb-a2a5-ed6043004243_PK-63-48.png' },
  { alt: 'easypaisa', src: 'https://img.lazcdn.com/us/domino/dd8e0447-8052-44f3-8ab2-b24c56a2491f_PK-139-84.png' },
  { alt: 'daraz-wallet', src: 'https://img.lazcdn.com/us/domino/e5c3cd93-b796-410f-9bfd-fbfdaa055149_PK-144-84.png' },
  { alt: 'jazzcash', src: 'https://img.lazcdn.com/us/domino/56915ba8-b2c0-4caf-b3a1-7e0f3d2d45cf_PK-139-84.png' },
  { alt: 'unionpay', src: 'https://img.lazcdn.com/us/domino/75489476-3c86-44ed-bf81-8b0579d56e1c_PK-139-84.png' },
  { alt: 'hbl', src: 'https://img.lazcdn.com/us/domino/6668ff96-bf9a-40bd-8ce4-f7f7c0bee385_PK-144-84.png' },
  { alt: 'emi', src: 'https://img.lazcdn.com/us/domino/7237a412-04cc-4571-a200-44f6f847a9da_PK-144-84.png' }
];

const INTERNATIONAL_VENTURES = [
  { name: 'Pakistan', img: 'https://img.lazcdn.com/us/domino/1fe7d756-2469-4d8e-82b2-d5eb7cbad875_PK-84-84.png' },
  { name: 'Bangladesh', img: 'https://img.lazcdn.com/us/domino/05a4ef2c-095c-407d-9295-aa45b5412de0_PK-84-84.png' },
  { name: 'Sri Lanka', img: 'https://img.lazcdn.com/us/domino/5536488d-c32a-44eb-8307-ed6651d907da_PK-84-84.png' },
  { name: 'Myanmar', img: 'https://img.lazcdn.com/us/domino/8896f696-b36f-4cb1-8576-2e86eed05046_PK-84-84.png' },
  { name: 'Nepal', img: 'https://img.lazcdn.com/us/domino/39f7f111-619f-47cd-993c-a551aaed15fd_PK-86-86.png' }
];

const SOCIAL_LINKS = [
  { alt: 'facebook', src: 'https://img.lazcdn.com/g/tps/imgextra/i3/O1CN01Wdetn224xMIRNihao_!!6000000007457-2-tps-34-34.png', url: 'https://www.facebook.com/darazpk' },
  { alt: 'X', src: 'https://img.lazcdn.com/us/domino/53d2eeea-55ed-4da7-99d6-31f9814b8e3e_PK-75-76.png', url: 'https://x.com/darazpk' },
  { alt: 'instagram', src: 'https://img.lazcdn.com/us/domino/f03a43e7-3655-4049-8c12-b1614ac2a2d4_PK-75-76.png', url: 'https://www.instagram.com/darazpk/' },
  { alt: 'youtube', src: 'https://img.lazcdn.com/us/domino/6bf9555a-40ae-466d-a756-907f70aa3461_PK-76-76.png', url: 'https://www.youtube.com/channel/UC2BZLVEe9yLof1ghc_YI0_A' }
];

export default function Footer({ isHomePage = true }) {
  return (
    <footer className="new-desktop-footer daraz-pc-theme-style">
      {/* 1. First Section: Customer Care, Daraz Links & App Download */}
      <div className="footer-first">
        <div className="container p-0">
          <div className="row g-0">
            <div className="col-3">
              <h3 className="footer-title">Customer Care</h3>
              <ul className="footer-list">
                {CUSTOMER_CARE_LINKS.map((link, idx) => (
                  <li key={idx} className="footer-li">
                    <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-3">
              <h3 className="footer-title">Daraz</h3>
              <ul className="footer-list">
                {DARAZ_LINKS.map((item, idx) => (
                  <li key={idx} className="footer-li">
                    {item.isText ? (
                      <span>{item.title}</span>
                    ) : (
                      <a href={item.url}>{item.title}</a>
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
                    style={{ width: '100%', height: '100%' }}
                  />
                </div>
                <div className="lzd-app-download-text">
                  <div className="title">Happy Shopping</div>
                  <div className="text">Download App</div>
                </div>
                <div className="store-links">
                  <a className="icon-appStore-footer" href="#appstore" aria-label="App Store">
                    <img
                      src="https://img.lazcdn.com/us/domino/2db6633b-c83c-48b7-9f7d-1262ee87cc80_PK-126-42.png"
                      alt="Apple App Download"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </a>
                  <a className="icon-android-footer" href="#googleplay" aria-label="Google Play">
                    <img
                      src="https://img.lazcdn.com/us/domino/4812f06f-072d-45be-a930-640edf4caeee_PK-126-42.png"
                      alt="Android App Download"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </a>
                  <a className="icon-huawei-footer" href="#huawei" aria-label="Huawei AppGallery">
                    <img
                      src="https://img.lazcdn.com/us/domino/7d216fe8-1bac-4ac9-81d3-072a9fbf32fc_PK-126-42.png"
                      alt="Huawei App Download"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Second Section: Payment Methods & Verified by */}
      <div className="footer-second">
        <div className="container p-0">
          <div className="row g-0">
            <div className="col-8">
              <h3 className="lzd-footer-h3">Payment Methods</h3>
              <div className="payment-card-list">
                {PAYMENT_METHODS.map((pm, idx) => (
                  <span key={idx} className="lzd-icon-payment-daraz">
                    <img src={pm.src} alt={pm.alt} />
                  </span>
                ))}
              </div>
            </div>
            <div className="col-4">
              <h3 className="lzd-footer-h3">Verified by</h3>
              <div className="lzd-footer-verified-item">
                <img
                  src="https://img.drz.lazcdn.com/g/tps/imgextra/i4/O1CN01ZaMORP1I3qlBom0V2_!!600000000838-2-tps-73-41.png"
                  alt="Verified by Daraz"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Third Section: Homepage Extra Content (SEO Text & Top Categories) */}
      {isHomePage && (
        <div className="footer-third">
          <div className="container p-0">
            <div className="row g-0">
              {/* Left Column: Homepage SEO Article Text */}
              <div className="col-6 pe-4">
                <div className="lzd-footer-third-new">
                  <h3 className="lzd-footer-title">How Daraz Transformed Online Shopping in Pakistan</h3>
                  <p>
                    Daraz first made waves in Pakistan’s e-commerce market after its introduction in 2012. We have since grown to become Pakistan’s largest platform for online shopping with a network spread across Asia in Pakistan, Bangladesh, Sri Lanka, Myanmar, and Nepal.
                  </p>
                  <p>
                    Our vision was to provide a safe, efficient online marketplace platform for vendors and customers across the country to come together. We started off exclusively as an online fashion retail platform and over the years expanded to become a complete one-stop solution for all your buying needs.
                  </p>
                </div>

                <div className="lzd-footer-third-new mt-3">
                  <h3 className="lzd-footer-title">What Makes Us Different from Other Online Shopping Platforms?</h3>
                  <p>
                    <strong>Select from the Largest Online Marketplace in Pakistan:</strong> With over 15 million products to select from, Daraz offers its customers the most comprehensive listing of products in the country. Whether you’re looking for electronics, apparel, appliances, or groceries – there is something for everyone.
                  </p>
                  <p>
                    <strong>Hassle Free Delivery:</strong> Online shopping is only as good as its execution and Daraz promises hassle free delivery right from the moment you order to when your package is dropped at your door.
                  </p>
                  <p>
                    <strong>Payment Options to Suit Every Style:</strong> Choose to pay through credit/debit card, cash on delivery, easypaisa, jazzcash or EMI instalments.
                  </p>
                  <p>
                    <strong>Shop from Verified Vendors:</strong> Daraz Marketplace and Daraz Mall give you the security of choosing from verified vendors and brands across Pakistan.
                  </p>
                </div>
              </div>

              {/* Right Column: Top Categories & Brands Tags */}
              <div className="col-6 ps-4">
                <h3 className="lzd-footer-title">Top Categories &amp; Brands</h3>
                
                <h4 className="lzd-footer-title-small">MOBILE PHONES IN PAKISTAN</h4>
                <div className="mb-2">
                  {['Apple iPhones', 'Honor Mobiles', 'Huawei Mobiles', 'Tecno Mobiles', 'Redmi Mobiles', 'Xiaomi Mi Mobiles', 'Nokia Mobiles', 'OnePlus Mobiles', 'Oppo Mobile Phones', 'Realme Mobiles', 'Samsung Mobile Phones', 'Vivo Mobile Phones'].map((cat, idx) => (
                    <a key={idx} href="#category" className="lzd-footer-category-tag">{cat}, </a>
                  ))}
                </div>

                <h4 className="lzd-footer-title-small">LATEST LAPTOPS</h4>
                <div className="mb-2">
                  {['Dell Laptops', 'HP Laptops', 'Lenovo Laptops', 'Gaming Graphic Cards', 'Macbook Pro 13', 'Hp Probook 650 G2'].map((cat, idx) => (
                    <a key={idx} href="#category" className="lzd-footer-category-tag">{cat}, </a>
                  ))}
                </div>

                <h4 className="lzd-footer-title-small">HOME APPLIANCES &amp; TV</h4>
                <div className="mb-2">
                  {['Microwave oven', 'Geyser', 'Heater', 'Refrigerators', 'Deep Freezers', 'Generators', 'Water Dispensers', 'Fans', 'Room Cooler', 'Solar Panel', 'Washing Machine', 'TCL LED TVs'].map((cat, idx) => (
                    <a key={idx} href="#category" className="lzd-footer-category-tag">{cat}, </a>
                  ))}
                </div>

                <h4 className="lzd-footer-title-small">TRENDING &amp; FASHION</h4>
                <div>
                  {['Online Bills', 'Core I5 Laptop', 'Samsung A32', 'Samsung A52', 'Vivo V20', 'Poco X3 Pro', 'Oppo Reno 6', 'Al-Karam Studio', 'Limelight', 'Junaid Jamshed', 'Oil & Ghee', 'Basmati Rice'].map((cat, idx) => (
                    <a key={idx} href="#category" className="lzd-footer-category-tag">{cat}, </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Fourth Section: Daraz International, Follow Us & Copyright */}
      <div className="footer-fourth">
        <div className="container p-0">
          <div className="row g-0 align-items-center">
            <div className="col-6">
              <h3 className="lzd-footer-title">Daraz International</h3>
              <div className="lzd-footer-venture-list">
                {INTERNATIONAL_VENTURES.map((country, idx) => (
                  <a key={idx} href="#country" className="lzd-footer-country-with-text">
                    <img src={country.img} alt={country.name} className="lzd-footer-country-image" />
                    <span className="lzd-footer-country-text">{country.name}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="col-3">
              <h3 className="lzd-footer-title">Follow Us</h3>
              <div className="lzd-follow-us-icon-list">
                {SOCIAL_LINKS.map((social, idx) => (
                  <a key={idx} href={social.url} className="lzd-follow-us-icon-daraz" target="_blank" rel="noopener noreferrer">
                    <img src={social.src} alt={social.alt} />
                  </a>
                ))}
              </div>
            </div>
            <div className="col-3">
              <div className="lzd-footer-copyright">
                &copy; Daraz 2026
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
