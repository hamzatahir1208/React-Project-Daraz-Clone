import { useState, useEffect } from 'react';
import categoryData from '../../data/categories.json';
import { SECTIONS } from '../../constants';
import './Categories.css';

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    setCategories(categoryData);
  }, []);

  return (
    <section id={SECTIONS.CATEGORIES} className="categories-section">
      <div className="container p-0">
        <div className="categories-header">
          <h2 className="categories-title">Categories</h2>
        </div>
        <div className="categories-box">
          <div className="row g-0">
            {categories.map((cat) => (
              <div key={cat.id} className="category-col">
                <a href={`#cat-${cat.id}`} className="category-item-card d-block text-decoration-none">
                  <div className="category-image-wrap">
                    <img src={cat.image} alt={cat.name} className="category-image" />
                  </div>
                  <p className="category-name">{cat.name}</p>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
