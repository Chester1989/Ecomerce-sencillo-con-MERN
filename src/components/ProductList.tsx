import React, { useEffect, useState } from "react";
import axios from "axios";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios.get("http://localhost:4000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2>Catálogo</h2>
      <ul>
        {products.map(p => (
          <li key={p._id}>
            <img src={p.image} alt={p.name} width="100" />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button>Añadir al carrito</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
