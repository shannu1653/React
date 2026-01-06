import React from "react";
import "./Card.css";

function Card({ image, name, price, rating }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h4>{name}</h4>
      <p className="price">₹{price}</p>
      <p className="rating">⭐ {rating}</p>
    </div>
  );
}

export default Card;
