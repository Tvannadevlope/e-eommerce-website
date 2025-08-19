import React from "react";
import "./NewCollection.css";
import new_collection from "../Assets/new_collections";
import Item from "../Item/Item";
const NewCollection = () => {
  return (
    <div className="new-collections">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {new_collection.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};

export default NewCollection;

// NewCollection.jsx
// import React, { useEffect, useState } from "react";
// import "./NewCollection.css";
// import Item from "../Item/Item";
// import { getAllProducts } from "../../api/productService";

// const NewCollection = () => {
//   const [collection, setCollection] = useState([]);

//   useEffect(() => {
//     const fetchCollection = async () => {
//       const res = await getAllProducts();
//       const cleaned = res.map(p => ({ id: p.id, ...p.attributes }));
//       setCollection(cleaned.slice(0, 8)); // show only first 8 or all if needed
//     };
//     fetchCollection();
//   }, []);

//   return (
//     <div className="new-collections">
//       <h1>NEW COLLECTIONS</h1>
//       <hr />
//       <div className="collections">
//         {collection.map((item, i) => (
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

// export default NewCollection;

