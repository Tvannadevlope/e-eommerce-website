import React from 'react'
import './Popular.css'
import data_products from '../Assets/data'
import Item from '../Item/Item'

const Popular = () => {
  return (
    <div className='popular'>
        <h1>POPULAR IN WOMEN</h1>
        <hr />
        <div className="popular-item">
            {data_products.map((item,i)=>{
                return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
            })}
        </div>

    </div>
  )
}

export default Popular

// Popular.jsx
// import React, { useEffect, useState } from 'react';
// import './Popular.css';
// import Item from '../Item/Item';
// import { getProductsByCategory } from '../../api/productService';

// const Popular = () => {
//   const [popularProducts, setPopularProducts] = useState([]);

//   useEffect(() => {
//     const fetchPopular = async () => {
//       const res = await getProductsByCategory('women'); // filter by 'women' category
//       const cleaned = res.map(p => ({ id: p.id, ...p.attributes }));
//       setPopularProducts(cleaned);
//     };
//     fetchPopular();
//   }, []);

//   return (
//     <div className="popular">
//       <h1>POPULAR IN WOMEN</h1>
//       <hr />
//       <div className="popular-item">
//         {popularProducts.map((item, i) => (
//           <Item
//             key={i}
//             id={item.id}
//             name={item.name}
//             image={item.image}
//             new_price={item.new_price}
//             old_price={item.old_price}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Popular;
