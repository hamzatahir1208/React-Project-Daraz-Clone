import { useEffect, useState } from 'react';
import { getCategories } from '../../services/categoryService';
import Dropdown from '../Dropdown/Dropdown';

const toMenuItems = (categories) => categories.map((category) => ({
  id: category.id,
  label: category.name,
  slug: category.slug,
  children: toMenuItems(category.children || []),
}));

export default function CategoryMenu() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let isCurrent = true;

    getCategories().then((categories) => {
      if (isCurrent) setItems(toMenuItems(categories));
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  const handleSelect = (item) => {
    window.location.hash = item.slug;
  };

  return (
    <Dropdown
      label="Categories"
      items={items}
      onSelect={handleSelect}
    />
  );
}
