import React from 'react'
import Hero from '../Components/Hero/Hero.jsx'
import Popular from '../Components/Popular/Popular.jsx'
import Offers from '../Components/Offers/Offers.jsx'
import NewCollection from '../Components/NewCollections/NewCollection.jsx'
import NewsLetter from '../Components/NewsLetter/NewsLetter.jsx'
const Shop = () => {
  return (
    <div>
      <Hero/>
      <Popular/>
      <Offers/>
      <NewCollection/>
      <NewsLetter/>
    </div>
  )
}

export default Shop

// Pages/Shop.jsx
// import React, { useEffect, useState } from "react";
// import "./Shop.css";

// function Shop() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:1337/api/products?populate=*")
//       .then((res) => res.json())
//       .then((data) => setProducts(data.data));
//   }, []);

//   return (
//     <div className="shop">
//       <h1>All Products</h1>
//       <div className="product-grid">
//         {products.map((product) => {
//           const { id, attributes } = product;
//           const imageUrl = attributes.image?.data?.attributes?.url;
//           return (
//             <div key={id} className="product-card">
//               {imageUrl && (
//                 <img
//                   src={`http://localhost:1337${imageUrl}`}
//                   alt={attributes.title}
//                 />
//               )}
//               <h2>{attributes.title}</h2>
//               <p>{attributes.description}</p>
//               <strong>${attributes.price}</strong>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default Shop;

// import React, { useEffect, useState } from 'react';
// import { getAllProducts } from '../api/productService';
// import Hero from '../Components/Hero/Hero.jsx';
// import Popular from '../Components/Popular/Popular.jsx';
// import Offers from '../Components/Offers/Offers.jsx';
// import NewCollection from '../Components/NewCollections/NewCollection.jsx';
// import NewsLetter from '../Components/NewsLetter/NewsLetter.jsx';

// const Shop = () => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       const result = await getAllProducts();
//       setProducts(result);
//     };
//     fetchData();
//   }, []);

//   return (
//     <div>
//       <Hero />
//       <Popular products={products} />
//       <Offers />
//       <NewCollection products={products} />
//       <NewsLetter />
//     </div>
//   );
// };

// export default Shop;

