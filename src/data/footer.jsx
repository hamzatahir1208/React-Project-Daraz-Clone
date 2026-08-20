const CUSTOMER_CARE_LINKS = [
  { id: 'cc-help-center', title: 'Help Center', href: '#help-center' },
  { id: 'cc-how-to-buy', title: 'How to Buy', href: '#how-to-buy' },
  { id: 'cc-corporate-bulk', title: 'Corporate & Bulk Purchasing', href: '#corporate-bulk-purchasing' },
  { id: 'cc-returns-refunds', title: 'Returns & Refunds', href: '#returns-refunds' },
  { id: 'cc-daraz-shop', title: 'Daraz Shop', href: '#daraz-shop' },
  { id: 'cc-contact-us', title: 'Contact Us', href: '#contact-us' },
  { id: 'cc-purchase-protection', title: 'Purchase Protection', href: '#purchase-protection' },
  { id: 'cc-pickup-points', title: 'Daraz Pick up Points', href: '#daraz-pick-up-points' }
];

const DARAZ_LINKS = [
  { id: 'dz-about-us', title: 'About Us', href: '#' },
  { id: 'dz-digital-payments', title: 'Digital Payments', href: '#' },
  { id: 'dz-daraz-donates', title: 'Daraz Donates', href: '#' },
  { id: 'dz-daraz-blog', title: 'Daraz Blog', href: '#' },
  { id: 'dz-terms', title: 'Terms & Conditions', href: '#' },
  { id: 'dz-privacy', title: 'Privacy Policy', href: '#' },
  { id: 'dz-ntn', title: 'NTN Number : 4012118-6', isText: true },
  { id: 'dz-strn', title: 'STRN Number : 1700401211818', isText: true },
  { id: 'dz-shopping-app', title: 'Online Shopping App', href: '#' },
  { id: 'dz-grocery', title: 'Online Grocery Shopping', href: '#' },
  { id: 'dz-exclusive', title: 'Daraz Exclusive', href: '#' },
  { id: 'dz-university', title: 'Daraz University', href: '#' },
  { id: 'dz-sell', title: 'Sell on Daraz', href: '#' },
  { id: 'dz-affiliate', title: 'Join Daraz Affiliate Program', href: '#' }
];

const PAYMENT_METHODS = [
  { id: 'pm-cod', alt: 'cod', src: 'https://img.lazcdn.com/us/domino/ee9913f8-8258-4382-b97e-e2047ce93012_PK-139-84.png' },
  { id: 'pm-visa', alt: 'visa', src: 'https://img.lazcdn.com/us/domino/78355368-8518-4b88-9f8e-e5751ee0863a_PK-140-84.png' },
  { id: 'pm-mastercard', alt: 'mastercard', src: 'https://img.lazcdn.com/us/domino/5ba8a652-1445-45cb-a2a5-ed6043004243_PK-63-48.png' },
  { id: 'pm-easypaisa', alt: 'easypaisa', src: 'https://img.lazcdn.com/us/domino/dd8e0447-8052-44f3-8ab2-b24c56a2491f_PK-139-84.png' },
  { id: 'pm-daraz-wallet', alt: 'daraz-wallet', src: 'https://img.lazcdn.com/us/domino/e5c3cd93-b796-410f-9bfd-fbfdaa055149_PK-144-84.png' },
  { id: 'pm-jazzcash', alt: 'jazzcash', src: 'https://img.lazcdn.com/us/domino/56915ba8-b2c0-4caf-b3a1-7e0f3d2d45cf_PK-139-84.png' },
  { id: 'pm-unionpay', alt: 'unionpay', src: 'https://img.lazcdn.com/us/domino/75489476-3c86-44ed-bf81-8b0579d56e1c_PK-139-84.png' },
  { id: 'pm-hbl', alt: 'hbl', src: 'https://img.lazcdn.com/us/domino/6668ff96-bf9a-40bd-8ce4-f7f7c0bee385_PK-144-84.png' },
  { id: 'pm-emi', alt: 'emi', src: 'https://img.lazcdn.com/us/domino/7237a412-04cc-4571-a200-44f6f847a9da_PK-144-84.png' }
];

const INTERNATIONAL_VENTURES = [
  { id: 'iv-pakistan', name: 'Pakistan', img: 'https://img.lazcdn.com/us/domino/1fe7d756-2469-4d8e-82b2-d5eb7cbad875_PK-84-84.png', href: '#country' },
  { id: 'iv-bangladesh', name: 'Bangladesh', img: 'https://img.lazcdn.com/us/domino/05a4ef2c-095c-407d-9295-aa45b5412de0_PK-84-84.png', href: '#country' },
  { id: 'iv-sri-lanka', name: 'Sri Lanka', img: 'https://img.lazcdn.com/us/domino/5536488d-c32a-44eb-8307-ed6651d907da_PK-84-84.png', href: '#country' },
  { id: 'iv-myanmar', name: 'Myanmar', img: 'https://img.lazcdn.com/us/domino/8896f696-b36f-4cb1-8576-2e86eed05046_PK-84-84.png', href: '#country' },
  { id: 'iv-nepal', name: 'Nepal', img: 'https://img.lazcdn.com/us/domino/39f7f111-619f-47cd-993c-a551aaed15fd_PK-86-86.png', href: '#country' }
];

const SOCIAL_LINKS = [
  { id: 'soc-facebook', alt: 'facebook', src: 'https://img.lazcdn.com/g/tps/imgextra/i3/O1CN01Wdetn224xMIRNihao_!!6000000007457-2-tps-34-34.png', href: 'https://www.facebook.com/darazpk' },
  { id: 'soc-x', alt: 'X', src: 'https://img.lazcdn.com/us/domino/53d2eeea-55ed-4da7-99d6-31f9814b8e3e_PK-75-76.png', href: 'https://x.com/darazpk' },
  { id: 'soc-instagram', alt: 'instagram', src: 'https://img.lazcdn.com/us/domino/f03a43e7-3655-4049-8c12-b1614ac2a2d4_PK-75-76.png', href: 'https://www.instagram.com/darazpk/' },
  { id: 'soc-youtube', alt: 'youtube', src: 'https://img.lazcdn.com/us/domino/6bf9555a-40ae-466d-a756-907f70aa3461_PK-76-76.png', href: 'https://www.youtube.com/channel/UC2BZLVEe9yLof1ghc_YI0_A' }
];

const APP_STORE_LINKS = [
  {
    id: 'app-apple',
    className: 'icon-appStore-footer',
    href: '#appstore',
    ariaLabel: 'App Store',
    src: 'https://img.lazcdn.com/us/domino/2db6633b-c83c-48b7-9f7d-1262ee87cc80_PK-126-42.png',
    alt: 'Apple App Download'
  },
  {
    id: 'app-android',
    className: 'icon-android-footer',
    href: '#googleplay',
    ariaLabel: 'Google Play',
    src: 'https://img.lazcdn.com/us/domino/4812f06f-072d-45be-a930-640edf4caeee_PK-126-42.png',
    alt: 'Android App Download'
  },
  {
    id: 'app-huawei',
    className: 'icon-huawei-footer',
    href: '#huawei',
    ariaLabel: 'Huawei AppGallery',
    src: 'https://img.lazcdn.com/us/domino/7d216fe8-1bac-4ac9-81d3-072a9fbf32fc_PK-126-42.png',
    alt: 'Huawei App Download'
  }
];

const SEO_SECTIONS = [
  {
    id: 'seo-intro',
    type: 'heading-paragraph',
    heading: 'How Daraz Transformed Online Shopping in Pakistan',
    headingClass: 'lzd-footer-title w-256',
    paragraph: 'How Daraz Transformed Online Shopping in Pakistan'
  },
  {
    id: 'seo-history',
    type: 'paragraph',
    content:
      "Daraz first made waves in Pakistan's e-commerce market after its introduction in 2012. We have since grown to become Pakistan's largest platform for online shopping with a network spread across Asia in Pakistan, Bangladesh, Sri Lanka, Myanmar, and Daraz.com.np. Our vision was to provide a safe, efficient online marketplace platform for vendors and customers across the country to come together. We started off exclusively as an online fashion retail platform and over the years expanded to become a complete one-stop solution for all your buying needs. Daraz prides itself on not being just another ecommerce venture in Asia. We work tirelessly to make sure that we provide users with the best online online shopping experience and value for their purchases. Whether you shop online through our website or our online shopping mobile App, you can expect easy navigation, customized recommendations, and a smooth online shopping experience guaranteed."
  },
  {
    id: 'seo-different',
    type: 'heading-blocks',
    heading: 'What Makes Us Different from Other Online Shopping Platforms?',
    blocks: [
      {
        id: 'seo-block-marketplace',
        title: 'Select from the Largest Online Marketplace in Pakistan',
        text: "With over 15 million products to select from, Daraz offers its customers the most comprehensive listing of products in the country. Whether you're looking for electronics, apparel, appliances, or groceries – there is something for everyone."
      },
      {
        id: 'seo-block-delivery',
        title: 'Hassle Free Delivery',
        text: 'Online shopping is only as good as its execution and Daraz promises hassle free delivery right from the moment you order to when your package is dropped at your door. We cater to both major and smaller cities alike, and give you the choice to track your package as it makes its way to you so you always know your order status. If you are unsatisfied with any aspect of your order, we have a simple 7-day return or exchange policy.'
      },
      {
        id: 'seo-block-payment',
        title: 'Payment Options to Suit Every Style',
        text: "You can choose to pay through a credit/debit card, opt for cash on delivery or even go for EMI (easy monthly instalments). You can also avail exclusive offers by downloading Daraz Wallet – a closed loop digital wallet that offers you a secure, easy way to make payments. We also have easypaisa & jazzcash payment method for our customers' ease"
      },
      {
        id: 'seo-block-vendors',
        title: 'Shop from Verified Vendors',
        text: "Daraz understands that online shopping in Pakistan comes with its fair share of risks. This is why with Daraz Marketplace and Daraz Mall customers have the security of choosing from verified vendors and brands from Karachi, Lahore, Islamabad and all across Pakistan. Now you'll never have to second guess authenticity because Daraz makes sure to do it for you!"
      }
    ]
  },
  {
    id: 'seo-extra',
    type: 'blocks',
    blocks: [
      {
        id: 'seo-block-global',
        title: 'Shop Around the World with Daraz Global Collection',
        text: "International sellers and local convenience come together with Daraz Global collection. Get the chance to shop online from vendors around the world without leaving the Daraz website. Featuring thousands of novelty gadgets and accessories, Daraz Global Collection offers you a selection of products that you won't find anywhere else when you're online shopping in Pakistan."
      },
      {
        id: 'seo-block-discounts',
        title: 'Avail Exclusive Discounts, Offers, and Promotions',
        text: "Online shopping with Daraz means you get the chance to avail exclusive online-only promotional packages as well as discount vouchers from our vendors when you shop from their pages. Our flash sales give you customized product offers all curated with the help of our advanced AI technology so you always have deals you'll actually be interested in!"
      },
      {
        id: 'seo-block-care',
        title: 'Buy Value, not Just Goods with Daraz Care',
        text: 'Daraz does not just cater online shopping in Pakistan but also aims to simplify the way you give back to society. With charities spanning across sectors of education, health care, environmental preservation, and shelters, you can choose to make a big difference with a few, simple clicks.'
      },
      {
        id: 'seo-block-corporate',
        title: 'Simplify Corporate Purchases',
        text: "Who says corporate purchases need to be a complicated affair? When you opt for Daraz Corporate, you get an efficient and transparent solution for your business' bulk purchasing needs. We're proud to be working with some of the most prestigious organizations in Pakistan across a number of different industries."
      }
    ]
  }
];

const CATEGORY_GROUPS_LEFT = [
  {
    id: 'cat-mobile-phones',
    title: 'MOBILE PHONES IN PAKISTAN',
    links: [
      { id: 'cat-apple-iphones', title: 'Apple iPhones', href: 'https://www.daraz.pk/smartphones/apple/' },
      { id: 'cat-honor', title: 'Honor Mobiles', href: 'https://www.daraz.pk/smartphones/honor/' },
      { id: 'cat-huawei', title: 'Huawei Mobiles', href: 'https://www.daraz.pk/smartphones/huawei/' },
      { id: 'cat-tecno', title: 'Tecno Mobiles', href: 'https://www.daraz.pk/smartphones/tecno-mobile/' },
      { id: 'cat-redmi', title: 'Redmi Mobiles', href: 'https://www.daraz.pk/smartphones/redmi/' },
      { id: 'cat-xiaomi-mi', title: 'Xiaomi Mi\u00a0Mobiles', href: 'https://www.daraz.pk/smartphones/mi/' },
      { id: 'cat-nokia', title: 'Nokia Mobiles', href: 'https://www.daraz.pk/smartphones/nokia/' },
      { id: 'cat-oneplus', title: 'OnePlus Mobiles', href: 'https://www.daraz.pk/smartphones/oneplus/' },
      { id: 'cat-oppo', title: 'Oppo\u00a0Mobile Phones', href: 'https://www.daraz.pk/smartphones/oppo/' },
      { id: 'cat-realme', title: 'Realme Mobiles', href: 'https://www.daraz.pk/smartphones/realme/' },
      { id: 'cat-samsung-phones', title: 'Samsung Mobile Phones', href: 'https://www.daraz.pk/smartphones/samsung/' },
      { id: 'cat-vivo', title: 'Vivo Mobile Phones', href: 'https://www.daraz.pk/smartphones/vivo/' },
      { id: 'cat-mobile-accessories', title: 'Mobile Accessories', href: 'https://www.daraz.pk/mobiles-tablets-accessories/' },
      { id: 'cat-smart-watches', title: 'Smart Watches', href: 'https://www.daraz.pk/smart-watches/' }
    ]
  },
  {
    id: 'cat-laptops',
    title: 'LATEST LAPTOPS',
    links: [
      { id: 'cat-dell', title: 'Dell Laptops', href: 'https://www.daraz.pk/laptops/dell/' },
      { id: 'cat-hp', title: 'HP Laptops', href: 'https://www.daraz.pk/laptops/hp/' },
      { id: 'cat-lenovo', title: 'Lenovo Laptops', href: 'https://www.daraz.pk/laptops/lenovo/' },
      { id: 'cat-mouse', title: 'Mouse', href: 'https://www.daraz.pk/mouse/' },
      { id: 'cat-graphic-cards', title: 'Gaming Graphic Cards', href: 'https://www.daraz.pk/computer-graphic-cards/' },
      { id: 'cat-ideapad-3', title: 'lenovo ideapad 3', href: 'https://www.daraz.pk/tag/lenovo-ideapad-3/' },
      { id: 'cat-macbook-pro-13', title: 'Macbook Pro 13', href: 'https://www.daraz.pk/tag/macbook-pro-13/' },
      { id: 'cat-probook-650', title: 'Hp Probook 650 G2', href: 'https://www.daraz.pk/tag/hp-probook-650-g2/' }
    ]
  },
  {
    id: 'cat-led-tv',
    title: 'LED TV',
    links: [
      { id: 'cat-changhong', title: 'Changhong Led Tv', href: 'https://www.daraz.pk/led-tvs/changhong-ruba/' },
      { id: 'cat-lg-tv', title: 'LG Led Tv', href: 'https://www.daraz.pk/led-tvs/lg/' },
      { id: 'cat-samsung-tv', title: 'Samsung Led Tv', href: 'https://www.daraz.pk/led-tvs/samsung/' },
      { id: 'cat-sony-tv', title: 'Sony Led Tv', href: 'https://www.daraz.pk/led-tvs/sony/' },
      { id: 'cat-tcl-tv', title: 'TCL LED TVs', href: 'https://www.daraz.pk/led-tvs/tcl/' }
    ]
  },
  {
    id: 'cat-home-appliances',
    title: 'HOME APPLIANCES',
    links: [
      { id: 'cat-microwave', title: 'Microwave oven', href: 'https://www.daraz.pk/microwaves/' },
      { id: 'cat-geyser', title: 'Geyser', href: 'https://www.daraz.pk/hot-water-systems/' },
      { id: 'cat-heater', title: 'Heater', href: 'https://www.daraz.pk/heaters/' },
      { id: 'cat-refrigerators', title: 'Refrigerators', href: 'https://www.daraz.pk/refrigerators/' },
      { id: 'cat-freezers', title: 'Deep Freezers', href: 'https://www.daraz.pk/freezers/' },
      { id: 'cat-generators', title: 'Generators', href: 'https://www.daraz.pk/generators/' },
      { id: 'cat-water-dispensers', title: 'Water Dispensers', href: 'https://www.daraz.pk/water-dispensers/' },
      { id: 'cat-fans', title: 'Fans', href: 'https://www.daraz.pk/fans/' },
      { id: 'cat-room-cooler', title: 'Room Cooler', href: 'https://www.daraz.pk/portable-ac/' },
      { id: 'cat-table-fans', title: 'Table Fans', href: 'https://www.daraz.pk/tag/wall-fan/' },
      { id: 'cat-wall-fans', title: 'Wall Fans', href: 'https://www.daraz.pk/tag/table-fan/' },
      { id: 'cat-exhaust-fans', title: 'Exhaust Fans', href: 'https://www.daraz.pk/shop-exhaust-fans/' },
      { id: 'cat-pedestal-fans', title: 'Pedestal Fans', href: 'https://www.daraz.pk/tag/pedestal-fans/' },
      { id: 'cat-window-ac', title: 'Window Ac', href: 'https://www.daraz.pk/tag/window-air-conditioners/' },
      { id: 'cat-solar-panel', title: 'Solar Panel', href: 'https://www.daraz.pk/tag/solar-panel/' },
      { id: 'cat-washing-machine', title: 'Washing Machine', href: 'https://www.daraz.pk/washing-machines/' }
    ]
  },
  {
    id: 'cat-dslr',
    title: 'DSLR CAMERAS',
    links: [
      { id: 'cat-tripods', title: 'Camera Tripods', href: 'https://www.daraz.pk/camera-tripods/' },
      { id: 'cat-drones', title: 'Drones', href: 'https://www.daraz.pk/drones/' },
      { id: 'cat-cctv', title: 'IP & CCTV Cameras', href: 'https://www.daraz.pk/security-surveillance/' },
      { id: 'cat-nikon-d7000', title: 'Nikon D7000', href: 'https://www.daraz.pk/tag/nikon-d7000/' },
      { id: 'cat-nikon-d5600', title: 'Nikon D5600', href: 'https://www.daraz.pk/tag/nikon-d5600/' },
      { id: 'cat-canon-200d', title: 'Canon 200D', href: 'https://www.daraz.pk/tag/canon-200d/' },
      { id: 'cat-canon-1200d', title: 'Canon 1200D', href: 'https://www.daraz.pk/tag/canon-1200d/' },
      { id: 'cat-instax', title: 'Fujifilm Instax Mini 11', href: 'https://www.daraz.pk/tag/fujifilm-instax-mini-11/' },
      { id: 'cat-canon-m50', title: 'Canon M50', href: 'https://www.daraz.pk/tag/canon-m50/' }
    ]
  },
  {
    id: 'cat-health-beauty',
    title: 'HEALTH & BEAUTY',
    links: [
      { id: 'cat-sunisa', title: 'sunisa foundation', href: 'https://www.daraz.pk/tag/sunisa-foundation/' },
      { id: 'cat-biofad', title: 'Biofad', href: 'https://www.daraz.pk/tag/biofad-cream/' },
      { id: 'cat-janssen', title: 'janssen facial kit', href: 'https://www.daraz.pk/tag/janssen-facial-kit/' },
      { id: 'cat-glutathione-injection', title: 'Glutathione Injection', href: 'https://www.daraz.pk/tag/glutathione-injection/' },
      { id: 'cat-glutathione-cream', title: 'Glutathione Cream', href: 'https://www.daraz.pk/tag/glutathione-cream/' },
      { id: 'cat-sauvage', title: 'Sauvage', href: 'https://www.daraz.pk/tag/dior-sauvage/' },
      { id: 'cat-glutathione-tablets', title: 'Glutathione Tablets', href: 'https://www.daraz.pk/tag/glutathione-1000mg-tablets/' },
      { id: 'cat-glutathione-soap', title: 'Glutathione Soap', href: 'https://www.daraz.pk/tag/glutathione-soap/' },
      { id: 'cat-infrared', title: 'Infrared Thermometers', href: 'https://www.daraz.pk/tag/ir-infrared-thermometers/' },
      { id: 'cat-n95', title: 'N95 Mask', href: 'https://www.daraz.pk/tag/n95-face-masks/' }
    ]
  },
  {
    id: 'cat-trending',
    title: 'TRENDING',
    links: [
      { id: 'cat-online-bills', title: 'Online Bills', href: 'https://www.daraz.pk/d-bills/' },
      { id: 'cat-core-i5', title: 'Core I5 Laptop', href: 'https://www.daraz.pk/tag/core-i5-laptops/' },
      { id: 'cat-gtx-1060', title: 'Gtx 1060', href: 'https://www.daraz.pk/tag/gtx-1060/' },
      { id: 'cat-samsung-a32', title: 'Samsung A32', href: 'https://www.daraz.pk/tag/samsung-a32/' },
      { id: 'cat-samsung-a51', title: 'Samsung A51', href: 'https://www.daraz.pk/tag/samsung-galaxy-a51/' },
      { id: 'cat-samsung-a52', title: 'Samsung A52', href: 'https://www.daraz.pk/tag/samsung-a52/' },
      { id: 'cat-samsung-a71', title: 'Samsung A71', href: 'https://www.daraz.pk/tag/samsung-galaxy-a-71/' },
      { id: 'cat-samsung-a72', title: 'Samsung A72', href: 'https://www.daraz.pk/tag/samsung-a72/' },
      { id: 'cat-samsung-m31', title: 'Samsung M31', href: 'https://www.daraz.pk/samsung-m31/' },
      { id: 'cat-samsung-s20', title: 'Samsung S20', href: 'https://www.daraz.pk/tag/samsung-galaxy-s-20/' },
      { id: 'cat-samsung-s20-ultra', title: 'Samsung S20 Ultra 5G', href: 'https://www.daraz.pk/tag/samsung-galaxy-s-20-ultra-5g/' },
      { id: 'cat-samsung-s21', title: 'Samsung S21', href: 'https://www.daraz.pk/tag/samsung-galaxy-s21/' },
      { id: 'cat-samsung-s21-ultra', title: 'Samsung S21 Ultra', href: 'https://www.daraz.pk/tag/samsung-galaxy-s21-ultra/' },
      { id: 'cat-samsung-z-flip', title: 'Samsung Z Flip', href: 'https://www.daraz.pk/tag/samsung-galaxy-z-flip/' },
      { id: 'cat-tecno-camon-17', title: 'Tecno Camon 17', href: 'https://www.daraz.pk/tag/tecno-camon-17/' },
      { id: 'cat-tecno-spark-6', title: 'Tecno Spark 6', href: 'https://www.daraz.pk/tecno-spark-6' },
      { id: 'cat-vivo-v20', title: 'Vivo V20', href: 'https://www.daraz.pk/tag/vivo-v20/' },
      { id: 'cat-poco-x3-pro', title: 'Poco X3 Pro', href: 'https://www.daraz.pk/tag/poco-x3-pro/' },
      { id: 'cat-vivo-v21', title: 'Vivo V21', href: 'https://www.daraz.pk/tag/vivo-v21/' },
      { id: 'cat-vivo-v21e', title: 'Vivo V21E', href: 'https://www.daraz.pk/tag/vivo-v21e/' },
      { id: 'cat-vivo-x70-pro', title: 'Vivo X70 Pro', href: 'https://www.daraz.pk/tag/vivo-x70-pro-pakistan/' },
      { id: 'cat-vivo-y12', title: 'Vivo Y12', href: 'https://www.daraz.pk/tag/vivo-y12/' },
      { id: 'cat-vivo-y12s', title: 'Vivo Y12S', href: 'https://www.daraz.pk/tag/vivo-y12s/' },
      { id: 'cat-vivo-y1s', title: 'Vivo Y1S', href: 'https://www.daraz.pk/tag/vivo-y1s-pakistan/' },
      { id: 'cat-vivo-y20', title: 'Vivo Y20', href: 'https://www.daraz.pk/tag/vivo-y20/' },
      { id: 'cat-vivo-y51', title: 'Vivo Y51', href: 'https://www.daraz.pk/tag/vivo-y51/' },
      { id: 'cat-vivo-y51s', title: 'Vivo Y51S', href: 'https://www.daraz.pk/tag/vivo-y51s/' },
      { id: 'cat-oppo-f19-pro', title: 'Oppo F19 Pro', href: 'https://www.daraz.pk/tag/oppo-f19-pro-pakistan/' },
      { id: 'cat-oppo-reno-6', title: 'Oppo Reno 6', href: 'https://www.daraz.pk/tag/oppo-reno-6-pakistan/' },
      { id: 'cat-poco-f3', title: 'Xiaomi Poco F3', href: 'https://www.daraz.pk/tag/xiaomi-poco-f3/' },
      { id: 'cat-poco-m3', title: 'Xiaomi Poco M3', href: 'https://www.daraz.pk/tag/xiaomi-poco-m3/' },
      { id: 'cat-poco-x3', title: 'Xiaomi Poco X3', href: 'https://www.daraz.pk/tag/xiaomi-poco-x3/' },
      { id: 'cat-poco-x3-gt', title: 'Xiaomi Poco X3 Gt', href: 'https://www.daraz.pk/tag/xiaomi-poco-x3-gt/' },
      { id: 'cat-redmi-9c', title: 'Xiaomi Redmi 9C', href: 'https://www.daraz.pk/tag/redmi-9c/' },
      { id: 'cat-redmi-note-10-pro', title: 'Xiaomi Redmi Note 10 Pro', href: 'https://www.daraz.pk/tag/xiaomi-redmi-note-10-pro/' },
      { id: 'cat-sharp-aquos', title: 'Sharp Aquos R2', href: 'https://www.daraz.pk/tag/sharp-aquos-r2/' }
    ]
  }
];

const CATEGORY_GROUPS_RIGHT = [
  {
    id: 'cat-womens-fashion',
    title: "WOMEN'S FASHION",
    links: [
      { id: 'cat-al-karam', title: 'Al-Karam Studio', href: 'https://www.daraz.pk/womens-lawn/al-karam/' },
      { id: 'cat-warda', title: 'Warda', href: 'https://www.daraz.pk/womens-lawn/asim-jofa/' },
      { id: 'cat-salitex', title: 'Salitex', href: 'https://www.daraz.pk/womens-lawn/salitex/' },
      { id: 'cat-bonanza', title: 'Bonanza Satrangi', href: 'https://www.daraz.pk/womens-lawn/bonanza-satrangi/' },
      { id: 'cat-edenrobe', title: 'Edenrobe', href: 'https://www.daraz.pk/womens-lawn/edenrobe/' },
      { id: 'cat-firdous', title: 'Firdous', href: 'https://www.daraz.pk/womens-lawn/firdous/' },
      { id: 'cat-junaid', title: 'Junaid Jamshed', href: 'https://www.daraz.pk/womens-lawn/junaid-jamshed/' },
      { id: 'cat-limelight', title: 'Limelight', href: 'https://www.daraz.pk/womens-lawn/limelight/' },
      { id: 'cat-sana-safinaz', title: 'Sana Safinaz', href: 'https://www.daraz.pk/womens-lawn/sana-safinaz/' },
      { id: 'cat-maahru', title: 'Mahru', href: 'https://www.daraz.pk/shop/maahru/' },
      { id: 'cat-pushup-bra', title: 'Pushup Bra', href: 'https://www.daraz.pk/tag/womens-pushup-bras/' },
      { id: 'cat-undergarments', title: 'Women Undergarments', href: 'https://www.daraz.pk/womens-lingerie-sleepwear/' }
    ]
  },
  {
    id: 'cat-mens-fashion',
    title: "MEN'S FASHION",
    links: [
      { id: 'cat-mens-shirts', title: "Men's Shirts", href: 'https://www.daraz.pk/mens-shirts/' },
      { id: 'cat-mens-tshirts', title: "Men's T-Shirts", href: 'https://www.daraz.pk/mens-t-shirts/' }
    ]
  },
  {
    id: 'cat-grocery',
    title: 'ONLINE GROCERY STORE',
    links: [
      { id: 'cat-oil-ghee', title: 'Oil & Ghee', href: 'https://www.daraz.pk/oil-ghee/' },
      { id: 'cat-basmati', title: 'Basmati Rice', href: 'https://www.daraz.pk/rice/' },
      { id: 'cat-dried-fruits', title: 'Dried Fruits', href: 'https://www.daraz.pk/dried-fruits/' },
      { id: 'cat-chocolates', title: 'Chocolates', href: 'https://www.daraz.pk/chocolates/' },
      { id: 'cat-mattresses', title: 'Mattresses', href: 'https://www.daraz.pk/mattresses/' }
    ]
  },
  {
    id: 'cat-books',
    title: 'ONLINE BOOK STORE',
    links: [
      { id: 'cat-english-books', title: 'English Books', href: 'https://www.daraz.pk/english-fiction-books/' },
      { id: 'cat-islamic-books', title: 'Islamic Books', href: 'https://www.daraz.pk/religion-books/' },
      { id: 'cat-history-books', title: 'History Books', href: 'https://www.daraz.pk/humanities-politics/' },
      { id: 'cat-literature', title: 'English Literature Books', href: 'https://www.daraz.pk/literature/' },
      { id: 'cat-kids-urdu', title: 'Kids Urdu Stories', href: 'https://www.daraz.pk/kids-urdu-stories/' },
      { id: 'cat-pride-prejudice', title: 'Pride & Prejudice', href: 'https://www.daraz.pk/pride-and-prejudice/' },
      { id: 'cat-harry-potter', title: 'Harry Potter Story Books', href: 'https://www.daraz.pk/harry-potter-and-the-philosophers-stone/' },
      { id: 'cat-namal', title: 'Namal Novel', href: 'https://www.daraz.pk/namal-nimra-ahmed/' },
      { id: 'cat-nimra-ahmed', title: 'Nimra Ahmed Novels', href: 'https://www.daraz.pk/nimra-ahmed-novels/' }
    ]
  },
  {
    id: 'cat-ac',
    title: 'AIR CONDITIONERS',
    links: [
      { id: 'cat-kenwood-ac', title: 'Kenwood Ac', href: 'https://www.daraz.pk/air-conditioners/kenwood/' },
      { id: 'cat-haier-ac', title: 'Haier Ac', href: 'https://www.daraz.pk/air-conditioners/haier/' },
      { id: 'cat-gree-ac', title: 'Gree Ac', href: 'https://www.daraz.pk/air-conditioners/gree/' },
      { id: 'cat-dawlance-ac', title: 'Dawlance Ac', href: 'https://www.daraz.pk/air-conditioners/dawlance/' },
      { id: 'cat-orient-ac', title: 'Orient Ac', href: 'https://www.daraz.pk/air-conditioners/orient/' },
      { id: 'cat-ecostar-ac', title: 'Ecostar Ac', href: 'https://www.daraz.pk/air-conditioners/ecostar/' },
      { id: 'cat-inverex-ac', title: 'Inverex Solar Ac', href: 'https://www.daraz.pk/tag/inverex-solar-ac/' },
      { id: 'cat-pel-ac', title: 'Pel Ac', href: 'https://www.daraz.pk/air-conditioners/pel/' }
    ]
  },
  {
    id: 'cat-top-mobiles',
    title: 'TOP MOBILE PHONES',
    links: [
      { id: 'cat-nokia-g20', title: 'Nokia G20', href: 'https://www.daraz.pk/tag/Nokia-g20/' },
      { id: 'cat-redmi-9', title: 'redmi 9', href: 'https://www.daraz.pk/tag/redmi-9/' },
      { id: 'cat-realme-7-pro', title: 'realme 7 pro', href: 'https://www.daraz.pk/tag/realme-7-pro/' },
      { id: 'cat-realme-c15', title: 'realme c15', href: 'https://www.daraz.pk/tag/realme-c15/' },
      { id: 'cat-realme-c21', title: 'realme c21', href: 'https://www.daraz.pk/tag/realme-c21/' },
      { id: 'cat-vivo-y20s', title: 'vivo y20s', href: 'https://www.daraz.pk/tag/vivo-y20s/' },
      { id: 'cat-realme-c11', title: 'realme c11 Price in Pakistan', href: 'https://www.daraz.pk/tag/realme-c11/' },
      { id: 'cat-itel-vision', title: 'itel vision 1 pro price in pakistan', href: 'https://www.daraz.pk/tag/vision-1-pro/' },
      { id: 'cat-samsung-a02', title: 'samsung galaxy a02 price in pakistan', href: 'https://www.daraz.pk/tag/samsung-galaxy-a02/' },
      { id: 'cat-infinix-hot-10', title: 'Infinix Hot 10', href: 'https://www.daraz.pk/tag/infinix-hot-10/' },
      { id: 'cat-infinix-hot-8', title: 'Infinix Hot 8', href: 'https://www.daraz.pk/tag/infinix-hot-8/' },
      { id: 'cat-infinix-hot-9', title: 'Infinix Hot 9', href: 'https://www.daraz.pk/tag/infinix-hot-9/' },
      { id: 'cat-infinix-note-10-pro', title: 'Infinix Note 10 Pro', href: 'https://www.daraz.pk/tag/infinix-note-10-pro/' },
      { id: 'cat-infinix-note-7', title: 'Infinix Note 7', href: 'https://www.daraz.pk/tag/infinix-note-7/' },
      { id: 'cat-infinix-note-8', title: 'Infinix Note 8', href: 'https://www.daraz.pk/tag/infinix-note-8-pakistan/' },
      { id: 'cat-infinix-zero-8', title: 'Infinix Zero 8', href: 'https://www.daraz.pk/infinix-zero-8/' },
      { id: 'cat-infinix-smart-5', title: 'Inifnix Smart 5', href: 'https://www.daraz.pk/tag/inifnix-smart-5/' },
      { id: 'cat-iphone-11', title: 'iPhone 11', href: 'https://www.daraz.pk/iphone-11/' },
      { id: 'cat-iphone-12', title: 'iPhone 12', href: 'https://www.daraz.pk/tag/iphone-12/' },
      { id: 'cat-iphone-12-pro-max', title: 'iphone 12 Pro Max', href: 'https://www.daraz.pk/tag/iphone-12-pro-max-pakistan/' },
      { id: 'cat-iphone-12-pro', title: 'iPhone 12 Pro', href: 'https://www.daraz.pk/tag/iphone-12-pro/' },
      { id: 'cat-iphone-6', title: 'iPhone 6', href: 'https://www.daraz.pk/iphone-6/' },
      { id: 'cat-itel-a25', title: 'Itel A25', href: 'https://www.daraz.pk/tag/itel-a25/' },
      { id: 'cat-mi-10t', title: 'Mi 10T', href: 'https://www.daraz.pk/mi-10t/' },
      { id: 'cat-nokia-105', title: 'Nokia 105', href: 'https://www.daraz.pk/tag/nokia-105/' },
      { id: 'cat-oppo-a15', title: 'Oppo A15', href: 'https://www.daraz.pk/tag/oppo-a15-pakistan/' },
      { id: 'cat-oppo-a15s', title: 'Oppo A15S', href: 'https://www.daraz.pk/tag/oppo-a15s/' },
      { id: 'cat-oppo-a53', title: 'Oppo A53', href: 'https://www.daraz.pk/tag/oppo-a53/' },
      { id: 'cat-oppo-a54', title: 'Oppo A54', href: 'https://www.daraz.pk/tag/oppo-a54/' },
      { id: 'cat-infinix-zero-x-pro', title: 'Infinix Zero X Pro', href: 'https://www.daraz.pk/tag/infinix-zero-x-pro/' },
      { id: 'cat-infinix-zero-x-neo', title: 'Infinix Zero X Neo', href: 'https://www.daraz.pk/tag/infinix-zero-x-neo-pakistan/' },
      { id: 'cat-oppo-f19', title: 'Oppo F19', href: 'https://www.daraz.pk/tag/oppo-f19/' },
      { id: 'cat-oppo-reno-5', title: 'Oppo Reno 5', href: 'https://www.daraz.pk/tag/oppo-reno-5/' },
      { id: 'cat-oppo-reno-5-pro', title: 'Oppo Reno 5 Pro', href: 'https://www.daraz.pk/tag/oppo-reno-5-pro/' },
      { id: 'cat-poco-m3-pro', title: 'Xiaomi Poco M3 Pro', href: 'https://www.daraz.pk/tag/poco-m3-pro/' },
      { id: 'cat-realme-6-pro', title: 'Realme 6 Pro', href: 'https://www.daraz.pk/realme-6-pro/' },
      { id: 'cat-realme-8', title: 'Realme 8', href: 'https://www.daraz.pk/tag/realme-8-pakistan/' },
      { id: 'cat-narzo-30a', title: 'Realme Narzo 30A', href: 'https://www.daraz.pk/tag/real-me-narzo-30a-price-pakistan/' },
      { id: 'cat-samsung-a02s', title: 'Samsung A02S', href: 'https://www.daraz.pk/tag/samsung-a02s/' },
      { id: 'cat-samsung-a11', title: 'Samsung A11', href: 'https://www.daraz.pk/tag/samsung-a11/' },
      { id: 'cat-samsung-a12', title: 'Samsung A12', href: 'https://www.daraz.pk/tag/samsung-a12/' },
      { id: 'cat-samsung-a31', title: 'Samsung A31', href: 'https://www.daraz.pk/tag/samsung-galaxy-a31/' },
      { id: 'cat-vivo-y33s', title: 'Vivo Y33s', href: 'https://www.daraz.pk/tag/vivo-y33s-pakistan/' },
      { id: 'cat-infinix-note-11', title: 'Infinix Note 11', href: 'https://www.daraz.pk/tag/infinix-note-11/' },
      { id: 'cat-spark-6-go', title: 'Tecno Spark 6 Go', href: 'https://www.daraz.pk/tag/spark-6-go/' },
      { id: 'cat-samsung-a52s', title: 'Samsung A52s', href: 'https://www.daraz.pk/tag/samsung-a52s/' },
      { id: 'cat-samsung-tab-a7', title: 'Samsung Tab A7 Lite', href: 'https://www.daraz.pk/tag/samsung-tab-a7-lite/' }
    ]
  },
  {
    id: 'cat-lazada',
    title: 'SHOP WORLDWIDE WITH LAZADA',
    links: [
      { id: 'cat-lazada-sg', title: 'Singapore', href: 'https://www.lazada.sg/' },
      { id: 'cat-lazada-my', title: 'Malaysia', href: 'https://www.lazada.com.my/' },
      { id: 'cat-lazada-ph', title: 'Philippines', href: 'https://www.lazada.com.ph/' },
      { id: 'cat-lazada-id', title: 'Indonesia', href: 'https://www.lazada.co.id/' },
      { id: 'cat-lazada-vn', title: 'Vietnam', href: 'https://www.lazada.vn/' },
      { id: 'cat-lazada-th', title: 'Thailand', href: 'https://www.lazada.co.th/' }
    ]
  },
  {
    id: 'cat-miravia',
    title: 'SHOP WORLDWIDE WITH MIRAVIA',
    links: [
      { id: 'cat-miravia-es', title: 'Spain', href: 'https://www.miravia.es/' },
      { id: 'cat-miravia-pt', title: 'Portugal', href: 'https://www.miravia.es/' }
    ]
  }
];

export {CUSTOMER_CARE_LINKS, DARAZ_LINKS, PAYMENT_METHODS, INTERNATIONAL_VENTURES, SOCIAL_LINKS, APP_STORE_LINKS,  SEO_SECTIONS,CATEGORY_GROUPS_LEFT, CATEGORY_GROUPS_RIGHT };