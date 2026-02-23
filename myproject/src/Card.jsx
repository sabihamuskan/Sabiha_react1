import React from "react";
import { flowers } from "./data";
import "./Card.css";

function Card({ searchTerm }) {
  const filteredFlowers = flowers.filter((flower) =>
    flower.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="card-container">
      {filteredFlowers.length > 0 ? (
        filteredFlowers.map((flower) => (
          <div className="card" key={flower.id}>
            <img
              src={flower.image}
              alt={flower.name}
              className="card-image"
            />
            <div className="card-content">
              <h3>{flower.name}</h3>
              <p className="price">${flower.price}</p>
              <button className="buy-btn">Buy Now</button>
            </div>
          </div>
        ))
      ) : (
        <h2>No flowers found 🌸❌</h2>
      )}
    </div>
  );
}

export default Card;























/*import React from "react";
import { flowers } from "./data";
import "./Card.css";

function Card() {
  return (
    <div className="card-container">
      {flowers.map((flower) => (
        <div className="card" key={flower.id}>
          <img
            src={flower.image}
            alt={flower.name}
            className="card-image"
          />
          <div className="card-content">
            <h3>{flower.name}</h3>
            <p className="price">${flower.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;*/
