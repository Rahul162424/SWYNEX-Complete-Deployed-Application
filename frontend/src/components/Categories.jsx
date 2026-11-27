import React from "react";
import { Apple, Carrot, Milk, Croissant } from "lucide-react";

const categories = [
  { name: "Fruits", icon: Apple },
  { name: "Vegetables", icon: Carrot },
  { name: "Dairy", icon: Milk },
  { name: "Bakery", icon: Croissant }
];

function Categories() {
  return (
    <section className="categories">
      <div className="section-heading">
        <h2>Shop by Category</h2>
        <p>Everything fresh, all in one place.</p>
      </div>

      <div className="category-list">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div className="category-card" key={category.name}>
              <div className="category-icon">
                <Icon size={32} />
              </div>
              <h3>{category.name}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;