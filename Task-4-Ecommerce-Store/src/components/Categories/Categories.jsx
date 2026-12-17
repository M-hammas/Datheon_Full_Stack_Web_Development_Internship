import "./Categories.css";
import {
  FaMobileAlt,
  FaTshirt,
  FaGamepad,
  FaCouch,
  FaClock,
  FaShoePrints,
} from "react-icons/fa";

const categories = [
  {
    name: "Electronics",
    icon: <FaMobileAlt />,
    products: "120 Products",
  },
  {
    name: "Fashion",
    icon: <FaTshirt />,
    products: "95 Products",
  },
  {
    name: "Gaming",
    icon: <FaGamepad />,
    products: "60 Products",
  },
  {
    name: "Furniture",
    icon: <FaCouch />,
    products: "45 Products",
  },
  {
    name: "Watches",
    icon: <FaClock />,
    products: "80 Products",
  },
  {
    name: "Shoes",
    icon: <FaShoePrints />,
    products: "150 Products",
  },
];

function Categories() {
  return (
    <section className="categories">
      <h2>Shop by Category</h2>

      <div className="category-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.name}>
            <div className="category-icon">{category.icon}</div>
            <h3>{category.name}</h3>
            <p>{category.products}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;