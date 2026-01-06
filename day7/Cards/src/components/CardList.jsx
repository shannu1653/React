import React from "react";
import Card from "./Card";
import "./CardList.css";

function CardList() {
  const products = [
    {
      id: 1,
      name: "Women Kurti",
      price: 599,
      rating: 4.3,
      image: "https://media.landmarkshops.in/cdn-cgi/image/h=831,w=615,q=85,fit=cover/max-new/1000014247756-Blue-INDIGO-1000014247756_01-2100.jpg"
    },
    {
      id: 2,
      name: "Men Shirt",
      price: 499,
      rating: 4.1,
      image: "https://media-us.landmarkshops.in/cdn-cgi/image/h=831,w=615,q=85,fit=cover/max-new/1000010531498-Blue-Navy-1000010531498-7092021_01-2100.jpg"
    },
    {
      id: 3,
      name: "Kids Dress",
      price: 399,
      rating: 4.5,
      image: "https://canary.contestimg.wish.com/api/webimage/5e03537dad4e5e0abbeef7b2-large.jpg?cache_buster=81410e65c7973ad739beacf4edbc937e"
    },
    {
      id: 3,
      name: "Kids Dress",
      price: 399,
      rating: 4.5,
      image: "https://canary.contestimg.wish.com/api/webimage/5e03537dad4e5e0abbeef7b2-large.jpg?cache_buster=81410e65c7973ad739beacf4edbc937e"
    },
    {
      id: 3,
      name: "Kids Dress",
      price: 399,
      rating: 4.5,
      image: "https://canary.contestimg.wish.com/api/webimage/5e03537dad4e5e0abbeef7b2-large.jpg?cache_buster=81410e65c7973ad739beacf4edbc937e"
    },
    {
      id: 3,
      name: "Kids Dress",
      price: 399,
      rating: 4.5,
      image: "https://canary.contestimg.wish.com/api/webimage/5e03537dad4e5e0abbeef7b2-large.jpg?cache_buster=81410e65c7973ad739beacf4edbc937e"
    },
    {
      id: 3,
      name: "Kids Dress",
      price: 399,
      rating: 4.5,
      image: "https://canary.contestimg.wish.com/api/webimage/5e03537dad4e5e0abbeef7b2-large.jpg?cache_buster=81410e65c7973ad739beacf4edbc937e"
    },
    
  ];

  return (
    <div className="card-container">
      {products.map((item) => (
        <Card
          key={item.id}
          image={item.image}
          name={item.name}
          price={item.price}
          rating={item.rating}
        />
      ))}
    </div>
  );
}

export default CardList;
