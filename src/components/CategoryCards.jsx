import {
  ShoppingBag,
  Gem,
  Shirt,
  Monitor,
  ArrowUpRight,
} from 'lucide-react';

const categories = [
  {
    name: 'Women',
    description: 'Everyday elegance',
    value: "women's clothing",
    icon: ShoppingBag,
    color: '#F0DAD6',
  },
  {
    name: 'Jewellery',
    description: 'The little details',
    value: 'jewelery',
    icon: Gem,
    color: '#EBDDD0',
  },
  {
    name: 'Men',
    description: 'Modern essentials',
    value: "men's clothing",
    icon: Shirt,
    color: '#E4DCD5',
  },
  {
    name: 'Tech',
    description: 'Connected living',
    value: 'electronics',
    icon: Monitor,
    color: '#E8DFE9',
  },
];

function CategoryCards({ onSelect }) {
  return (
    <section
      className="category-cards"
      aria-label="Browse collections"
    >

      {categories.map(({
        name,
        description,
        value,
        icon: Icon,
        color
      }) => (

        <button
          key={value}
          type="button"
          className="category-card"
          style={{ background: color }}
          onClick={() => {
            onSelect(value);

            document
              .getElementById('collection')
              ?.scrollIntoView({
                behavior: 'smooth',
              });
          }}
        >

          <div className="category-card-top">

            <div className="category-card-icon">
              <Icon size={23} strokeWidth={1.5} />
            </div>

            <ArrowUpRight
              size={20}
              strokeWidth={1.5}
            />

          </div>

          <div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>

        </button>

      ))}

    </section>
  );
}

export default CategoryCards;