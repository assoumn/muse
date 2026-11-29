import {
  LayoutGrid,
  Shirt,
  Gem,
  ShoppingBag,
  Monitor,
} from 'lucide-react';

const categories = [
  { label: 'All', value: '', icon: LayoutGrid },
  { label: 'Women', value: "women's clothing", icon: ShoppingBag },
  { label: 'Jewellery', value: 'jewelery', icon: Gem },
  { label: 'Men', value: "men's clothing", icon: Shirt },
  { label: 'Tech', value: 'electronics', icon: Monitor },
];

function CategoryFilter({ selectedCategory, onChange }) {
  return (
    <div className="category-filters">
      {categories.map(({ label, value, icon: Icon }) => (
        <button
          key={value}
          type="button"
          className={`category-pill ${
            selectedCategory === value ? 'active' : ''
          }`}
          onClick={() => onChange(value)}
          aria-pressed={selectedCategory === value}
        >
          <Icon size={17} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;