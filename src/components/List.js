import React from "react";
import "./List.css";

const pastries = [
  { id: 1, name: "Chocolate Croissant", description: "Flaky, buttery croissant filled with rich chocolate.", image: "https://i.pinimg.com/1200x/76/68/05/7668050c76dc22a119dead348c4272cb.jpg" },
  { id: 2, name: "Strawberry Tart", description: "Fresh strawberries with cream on a crispy tart base.", image: "https://i.pinimg.com/1200x/d9/fc/96/d9fc96b8c5119d2525c077adb30ac3ae.jpg" },
  { id: 3, name: "Cupcake Delight", description: "Moist vanilla cupcake topped with creamy frosting.", image: "https://i.pinimg.com/1200x/e8/e5/96/e8e59649fb31b57baf8bac57970095c8.jpg" },
  { id: 4, name: "Macarons", description: "Colorful, delicate French macarons with assorted flavors.", image: "https://i.pinimg.com/1200x/96/db/b2/96dbb2c7e219d39c7d0e4c54fb19bdbe.jpg" }
];

function List() {
  return (
    <section className="list" id="menu">
      <h2>Our Pastries</h2>
      <div className="list-items">
        {pastries.map((item) => (
          <div key={item.id} className="card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default List;
