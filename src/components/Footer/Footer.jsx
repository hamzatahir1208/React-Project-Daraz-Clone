import React from 'react';
import './Footer.css';
import verifiedBy from '../../assets/verified-by.png';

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
                      className='w-h-100'
                    />
                  </a>
                  <a className="icon-android-footer" href="#googleplay" aria-label="Google Play">
                    <img
                      src="https://img.lazcdn.com/us/domino/4812f06f-072d-45be-a930-640edf4caeee_PK-126-42.png"
                      alt="Android App Download"
                      className='w-h-100'
                    />
                  </a>
                  <a className="icon-huawei-footer" href="#huawei" aria-label="Huawei AppGallery">
                    <img
                      src="https://img.lazcdn.com/us/domino/7d216fe8-1bac-4ac9-81d3-072a9fbf32fc_PK-126-42.png"
                      alt="Huawei App Download"
                      className='w-h-100'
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
            <div className="col-4">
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
                  src={verifiedBy}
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
          <div className="lzd-footer-inner px-6">
            <div className="row g-0">

              <div className="col-lg-6 lzd-footer-left">

                <div className="lzd-footer-about lzd-footer-third-new">
                  <h1 className="lzd-footer-title w-256">
                    How Daraz Transformed Online Shopping in Pakistan
                  </h1>
                  <p>How Daraz Transformed Online Shopping in Pakistan</p>
                </div>

                <div className="lzd-footer-about lzd-footer-third-new">
                  Daraz first made waves in Pakistan&rsquo;s e-commerce market after its introduction
                  in 2012. We have since grown to become Pakistan&rsquo;s largest platform for online
                  shopping with a network spread across Asia in Pakistan, Bangladesh, Sri Lanka,
                  Myanmar, and Daraz.com.np. Our vision was to provide a safe, efficient online
                  marketplace platform for vendors and customers across the country to come together.
                  We started off exclusively as an online fashion retail platform and over the years
                  expanded to become a complete one-stop solution for all your buying needs. Daraz
                  prides itself on not being just another ecommerce venture in Asia. We work tirelessly
                  to make sure that we provide users with the best online online shopping experience
                  and value for their purchases. Whether you shop online through our website or our
                  online shopping mobile App, you can expect easy navigation, customized
                  recommendations, and a smooth online shopping experience guaranteed.
                </div>

                <div className="lzd-footer-about lzd-footer-third-new">
                  <h3 className="lzd-footer-title">
                    What Makes Us Different from Other Online Shopping Platforms?
                  </h3>
                  <b style={{ fontWeight: 600 }}>
                    Select from the Largest Online Marketplace in Pakistan
                  </b>
                  <br />
                  With over 15 million products to select from, Daraz offers its customers the most
                  comprehensive listing of products in the country. Whether you&rsquo;re looking for
                  electronics, apparel, appliances, or groceries &ndash; there is something for
                  everyone.
                  <br />
                  <br />
                  <b style={{ fontWeight: 600 }}>Hassle Free Delivery</b>
                  <br />
                  Online shopping is only as good as its execution and Daraz promises hassle free
                  delivery right from the moment you order to when your package is dropped at your
                  door. We cater to both major and smaller cities alike, and give you the choice to
                  track your package as it makes its way to you so you always know your order status.
                  If you are unsatisfied with any aspect of your order, we have a simple 7-day return
                  or exchange policy.
                  <br />
                  <br />
                  <b style={{ fontWeight: 600 }}>Payment Options to Suit Every Style</b>
                  <br />
                  You can choose to pay through a credit/debit card, opt for cash on delivery or even
                  go for EMI (easy monthly instalments). You can also avail exclusive offers by
                  downloading Daraz Wallet &ndash; a closed loop digital wallet that offers you a
                  secure, easy way to make payments. We also have easypaisa &amp; jazzcash payment
                  method for our customers&apos; ease
                  <br />
                  <br />
                  <b style={{ fontWeight: 600 }}>Shop from Verified Vendors</b>
                  <br />
                  Daraz understands that online shopping in Pakistan comes with its fair share of
                  risks. This is why with Daraz Marketplace and Daraz Mall customers have the security
                  of choosing from verified vendors and brands from Karachi, Lahore, Islamabad and all
                  across Pakistan. Now you&rsquo;ll never have to second guess authenticity because
                  Daraz makes sure to do it for you!
                </div>

                <div className="lzd-footer-about lzd-footer-third-new">
                  <b style={{ fontWeight: 600 }}>Shop Around the World with Daraz Global Collection</b>
                  <br />
                  International sellers and local convenience come together with Daraz Global
                  collection. Get the chance to shop online from vendors around the world without
                  leaving the Daraz website. Featuring thousands of novelty gadgets and accessories,
                  Daraz Global Collection offers you a selection of products that you won&rsquo;t find
                  anywhere else when you&rsquo;re online shopping in Pakistan.
                  <br />
                  <br />
                  <b style={{ fontWeight: 600 }}>Avail Exclusive Discounts, Offers, and Promotions</b>
                  <br />
                  Online shopping with Daraz means you get the chance to avail exclusive online-only
                  promotional packages as well as discount vouchers from our vendors when you shop
                  from their pages. Our flash sales give you customized product offers all curated
                  with the help of our advanced AI technology so you always have deals you&rsquo;ll
                  actually be interested in!
                  <br />
                  <br />
                  <b style={{ fontWeight: 600 }}>Buy Value, not Just Goods with Daraz Care</b>
                  <br />
                  Daraz does not just cater online shopping in Pakistan but also aims to simplify the
                  way you give back to society. With charities spanning across sectors of education,
                  health care, environmental preservation, and shelters, you can choose to make a big
                  difference with a few, simple clicks.
                  <br />
                  <br />
                  <b style={{ fontWeight: 600 }}>Simplify Corporate Purchases</b>
                  <br />
                  Who says corporate purchases need to be a complicated affair? When you opt for Daraz
                  Corporate, you get an efficient and transparent solution for your business&rsquo;
                  bulk purchasing needs. We&rsquo;re proud to be working with some of the most
                  prestigious organizations in Pakistan across a number of different industries.
                </div>

              </div>

              {/* MIDDLE 25% - Top Categories & Brands */}
              <div className="col-lg-3">
                <div className="lzd-footer-top-category lzd-footer-category-left">
                  <h3 className="lzd-footer-title">Top Categories &amp; Brands</h3>

                  <div className="lzd-footer-categoty-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">MOBILE PHONES IN PAKISTAN</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/apple/">Apple iPhones</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/honor/">Honor Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/huawei/">Huawei Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/tecno-mobile/">Tecno Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/redmi/">Redmi Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/mi/">Xiaomi Mi&nbsp;Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/nokia/">Nokia Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/oneplus/">OnePlus Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/oppo/">Oppo&nbsp;Mobile Phones</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/realme/">Realme Mobiles</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/samsung/">Samsung Mobile Phones</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smartphones/vivo/">Vivo Mobile Phones</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/mobiles-tablets-accessories/">Mobile Accessories</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/smart-watches/">Smart Watches</a>

                  <div className="lzd-footer-categoty-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">LATEST LAPTOPS</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/laptops/dell/">Dell Laptops</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/laptops/hp/">HP Laptops</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/laptops/lenovo/">Lenovo Laptops</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/mouse/">Mouse</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/computer-graphic-cards/">Gaming Graphic Cards</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/lenovo-ideapad-3/">lenovo ideapad 3</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/macbook-pro-13/">Macbook Pro 13</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/hp-probook-650-g2/">Hp Probook 650 G2</a>

                  <div className="lzd-footer-categoty-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">LED TV</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/led-tvs/changhong-ruba/">Changhong Led Tv</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/led-tvs/lg/">LG Led Tv</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/led-tvs/samsung/">Samsung Led Tv</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/led-tvs/sony/">Sony Led Tv</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/led-tvs/tcl/">TCL LED TVs</a>

                  <div className="lzd-footer-categoty-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">HOME APPLIANCES</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/microwaves/">Microwave oven</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/hot-water-systems/">Geyser</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/heaters/">Heater</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/refrigerators/">Refrigerators</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/freezers/">Deep Freezers</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/generators/">Generators</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/water-dispensers/">Water Dispensers</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/fans/">Fans</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/portable-ac/">Room Cooler</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/wall-fan/">Table Fans</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/table-fan/">Wall Fans</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/shop-exhaust-fans/">Exhaust Fans</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/pedestal-fans/">Pedestal Fans</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/window-air-conditioners/">Window Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/solar-panel/">Solar Panel</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/washing-machines/">Washing Machine</a>

                  <div className="lzd-footer-categoty-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">DSLR CAMERAS</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/camera-tripods/">Camera Tripods</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/drones/">Drones</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/security-surveillance/">IP &amp; CCTV Cameras</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/nikon-d7000/">Nikon D7000</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/nikon-d5600/">Nikon D5600</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/canon-200d/">Canon 200D</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/canon-1200d/">Canon 1200D</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/fujifilm-instax-mini-11/">Fujifilm Instax Mini 11</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/canon-m50/">Canon M50</a>

                  <div className="lzd-footer-categoty-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">HEALTH &amp; BEAUTY</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/sunisa-foundation/">sunisa foundation</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/biofad-cream/">Biofad</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/janssen-facial-kit/">janssen facial kit</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/glutathione-injection/">Glutathione Injection</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/glutathione-cream/">Glutathione Cream</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/dior-sauvage/">Sauvage</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/glutathione-1000mg-tablets/">Glutathione Tablets</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/glutathione-soap/">Glutathione Soap</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/ir-infrared-thermometers/">Infrared Thermometers</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/n95-face-masks/">N95 Mask</a>

                  <div className="lzd-footer-categoty-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">TRENDING</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/d-bills/">Online Bills</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/core-i5-laptops/">Core I5 Laptop</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/gtx-1060/">Gtx 1060</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-a32/">Samsung A32</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-a51/">Samsung A51</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-a52/">Samsung A52</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-a-71/">Samsung A71</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-a72/">Samsung A72</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/samsung-m31/">Samsung M31</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-s-20/">Samsung S20</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-s-20-ultra-5g/">Samsung S20 Ultra 5G</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-s21/">Samsung S21</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-s21-ultra/">Samsung S21 Ultra</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-z-flip/">Samsung Z Flip</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/tecno-camon-17/">Tecno Camon 17</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tecno-spark-6">Tecno Spark 6</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-v20/">Vivo V20</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/poco-x3-pro/">Poco X3 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-v21/">Vivo V21</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-v21e/">Vivo V21E</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-x70-pro-pakistan/">Vivo X70 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y12/">Vivo Y12</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y12s/">Vivo Y12S</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y1s-pakistan/">Vivo Y1S</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y20/">Vivo Y20</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y51/">Vivo Y51</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y51s/">Vivo Y51S</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-f19-pro-pakistan/">Oppo F19 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-reno-6-pakistan/">Oppo Reno 6</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/xiaomi-poco-f3/">Xiaomi Poco F3</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/xiaomi-poco-m3/">Xiaomi Poco M3</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/xiaomi-poco-x3/">Xiaomi Poco X3</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/xiaomi-poco-x3-gt/">Xiaomi Poco X3 Gt</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/redmi-9c/">Xiaomi Redmi 9C</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/xiaomi-redmi-note-10-pro/">Xiaomi Redmi Note 10 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/sharp-aquos-r2/">Sharp Aquos R2</a>

                  <div className="lzd-footer-categoty-border"></div>
                </div>
              </div>

              {/* RIGHT 25% - Fashion / Grocery / Books / AC / Top Mobiles / Worldwide */}
              <div className="col-lg-3">
                <div className="lzd-footer-top-category lzd-footer-category-right">

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">WOMEN&apos;S FASHION</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/al-karam/">Al-Karam Studio</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/asim-jofa/">Warda</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/salitex/">Salitex</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/bonanza-satrangi/">Bonanza Satrangi</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/edenrobe/">Edenrobe</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/firdous/">Firdous</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/junaid-jamshed/">Junaid Jamshed</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/limelight/">Limelight</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lawn/sana-safinaz/">Sana Safinaz</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/shop/maahru/">Mahru</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/womens-pushup-bras/">Pushup Bra</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/womens-lingerie-sleepwear/">Women Undergarments</a>

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">MEN&apos;S FASHION</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/mens-shirts/">Men&apos;s Shirts</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/mens-t-shirts/">Men&apos;s T-Shirts</a>

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">ONLINE GROCERY STORE</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/oil-ghee/">Oil &amp; Ghee</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/rice/">Basmati Rice</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/dried-fruits/">Dried Fruits</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/chocolates/">Chocolates</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/mattresses/">Mattresses</a>

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">ONLINE BOOK STORE</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/english-fiction-books/">English Books</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/religion-books/">Islamic Books</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/humanities-politics/">History Books</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/literature/">English Literature Books</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/kids-urdu-stories/">Kids Urdu Stories</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/pride-and-prejudice/">Pride &amp; Prejudice</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/harry-potter-and-the-philosophers-stone/">Harry Potter Story Books</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/namal-nimra-ahmed/">Namal Novel</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/nimra-ahmed-novels/">Nimra Ahmed Novels</a>

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">AIR CONDITIONERS</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/air-conditioners/kenwood/">Kenwood Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/air-conditioners/haier/">Haier Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/air-conditioners/gree/">Gree Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/air-conditioners/dawlance/">Dawlance Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/air-conditioners/orient/">Orient Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/air-conditioners/ecostar/">Ecostar Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/inverex-solar-ac/">Inverex Solar Ac</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/air-conditioners/pel/">Pel Ac</a>

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">TOP MOBILE PHONES</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/Nokia-g20/">Nokia G20</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/redmi-9/">redmi 9</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/realme-7-pro/">realme 7 pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/realme-c15/">realme c15</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/realme-c21/">realme c21</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y20s/">vivo y20s</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/realme-c11/">realme c11 Price in Pakistan</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vision-1-pro/">itel vision 1 pro price in pakistan</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-a02/">samsung galaxy a02 price in pakistan</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-hot-10/">Infinix Hot 10</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-hot-8/">Infinix Hot 8</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-hot-9/">Infinix Hot 9</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-note-10-pro/">Infinix Note 10 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-note-7/">Infinix Note 7</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-note-8-pakistan/">Infinix Note 8</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/infinix-zero-8/">Infinix Zero 8</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/inifnix-smart-5/">Inifnix Smart 5</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/iphone-11/">iPhone 11</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/iphone-12/">iPhone 12</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/iphone-12-pro-max-pakistan/">iphone 12 Pro Max</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/iphone-12-pro/">iPhone 12 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/iphone-6/">iPhone 6</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/itel-a25/">Itel A25</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/mi-10t/">Mi 10T</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/nokia-105/">Nokia 105</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-a15-pakistan/">Oppo A15</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-a15s/">Oppo A15S</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-a53/">Oppo A53</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-a54/">Oppo A54</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-zero-x-pro/">Infinix Zero X Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-zero-x-neo-pakistan/">Infinix Zero X Neo</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-f19/">Oppo F19</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-reno-5/">Oppo Reno 5</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/oppo-reno-5-pro/">Oppo Reno 5 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/poco-m3-pro/">Xiaomi Poco M3 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/realme-6-pro/">Realme 6 Pro</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/realme-8-pakistan/">Realme 8</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/real-me-narzo-30a-price-pakistan/">Realme Narzo 30A</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-a02s/">Samsung A02S</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-a11/">Samsung A11</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-a12/">Samsung A12</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-galaxy-a31/">Samsung A31</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/vivo-y33s-pakistan/">Vivo Y33s</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/infinix-note-11/">Infinix Note 11</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/spark-6-go/">Tecno Spark 6 Go</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-a52s/">Samsung A52s</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.daraz.pk/tag/samsung-tab-a7-lite/">Samsung Tab A7 Lite</a>

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">SHOP WORLDWIDE WITH LAZADA</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.lazada.sg/">Singapore</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.lazada.com.my/">Malaysia</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.lazada.com.ph/">Philippines</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.lazada.co.id/">Indonesia</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.lazada.vn/">Vietnam</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.lazada.co.th/">Thailand</a>

                  <div className="lzd-footer-tag-margin"></div>
                  <h4 className="lzd-footer-title-small">
                    <span className="lzd-footer-title-small">SHOP WORLDWIDE WITH MIRAVIA</span>
                  </h4>
                  <a className="lzd-footer-category-tag" href="https://www.miravia.es/">Spain</a>,{" "}
                  <a className="lzd-footer-category-tag" href="https://www.miravia.es/">Portugal</a>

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
