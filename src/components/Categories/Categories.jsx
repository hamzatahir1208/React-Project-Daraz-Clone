import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllCategories } from '../../services/categoryService';
import { CATEGORIES_PAGE_ROUTE } from '../../constants';
import './Categories.css';

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getAllCategories().then((data) => {
      setCategories(data);
    });
  }, []);

  return (
    <section id={"categories"} className="categories-section">
      <div className="container p-0">
        <div className="categories-header">
          <h2 className="categories-title">Categories</h2>
        </div>
        <div className="categories-box">
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`${CATEGORIES_PAGE_ROUTE}${cat.id}`}
                className="category-item-card text-decoration-none"
              >
                <div className="category-image-wrap">
                  <img src={cat.image} alt={cat.name} className="category-image" />
                </div>
                <p className="category-name">{cat.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}