
import { useState } from 'react';
import './Dropdown.css';

const categoriesData = [
  { id: 1, name: 'Electronic Accessories', subcategories: ['Mobile Accessories', 'Camera Accessories', 'Wearable', 'Network Components', 'Computer Components', 'Headphones & Headsets', 'Printers', 'Storage', 'Portable Speakers', 'Gaming Accessories', 'Monitors & Accessories', 'Computer Accessories'] },
  { id: 2, name: 'TV & Home Appliances', subcategories: ['TV', 'Refrigerators', 'Washing Machines'] },
  { id: 3, name: 'Health & Beauty', subcategories: ['Makeup', 'Skincare', 'Fragrances'] },
  { id: 4, name: 'Mother & Baby', subcategories: ['Diapers', 'Baby Gear'] },
  { id: 5, name: 'Electronic Devices', subcategories: ['Smartphones', 'Laptops'] },
  { id: 6, name: 'Groceries & Pets', subcategories: ['Beverages', 'Pet Food'] },
  { id: 7, name: 'Home & Lifestyle', subcategories: ['Furniture', 'Kitchenware'] },
  { id: 8, name: 'Women\'s Fashion', subcategories: ['Clothing', 'Shoes'] },
  { id: 9, name: 'Men\'s Fashion', subcategories: ['Clothing', 'Shoes'] },
  { id: 10, name: 'Watches, Bags & Jewellery', subcategories: ['Watches', 'Handbags'] },
  { id: 11, name: 'Sports & Outdoor', subcategories: ['Fitness', 'Camping'] },
  { id: 12, name: 'Automotive & Motorbike', subcategories: ['Car Parts', 'Helmets'] },
];

const Dropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div
      className="custom-nav-category-container"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        setIsOpen(false);
        setActiveCategory(null);
      }}
    >
      <div className={`custom-nav-category-label ${isOpen ? 'active' : ''}`}>
        <span className="text">Categories</span>
        <span className="icon">{isOpen ? <i className='bi bi-chevron-up'></i> : <i className="bi bi-chevron-down"></i>}</span>
      </div>

      {isOpen && (
        <div className="custom-menu-dropdown">
          <div className="menu-wrapper">
            {/* Level 1 */}
            <ul className="root-list">
              {categoriesData.map((cat) => (
                <li
                  key={cat.id}
                  className={`root-item ${activeCategory?.id === cat.id ? 'active' : ''}`}
                  onMouseEnter={() => setActiveCategory(cat)}
                >
                  <a href="#">{cat.name}</a>
                  {activeCategory?.id === cat.id && (
                    <span className="arrow"><i className="bi bi-chevron-right"></i></span>
                  )}
                </li>
              ))}
            </ul>

            {/* Level 2 */}
            {activeCategory && (
              <ul className="sub-list">
                {activeCategory.subcategories.map((sub, index) => (
                  <li key={index} className="sub-item">
                    <a href="#">{sub}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
