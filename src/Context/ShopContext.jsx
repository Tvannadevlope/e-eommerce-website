// import React, {createContext} from "react";
// import all_product from '../Components/Assets/all_product';
// import {useState} from "react";


// export const ShopContext = createContext(null);
// const getDefaultCart = () =>{
//     let cart = {};
//     for (let index = 0; index < all_product.length+1; index++){
//         cart[index] = 0;
//     }
//     return cart;
// }
// // props
// const ShopContextProvider = ({children}) =>{
// // getDefaultCart()
//     const [cartItems,setCartItems] = useState({});


//     const addToCart = (itemId) =>{
//         setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
//         console.log(cartItems);
//     }

//     const removeFromCart = (itemId) =>{
//         setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
//     }

//     const getTotalCartAmount = () => {

//         let totalAmount = 0;
//         for(const item in cartItems)
//         {
//             if(cartItems[item]>0)
//             {
//                 let itemInfo = all_product.find((product)=>product.id ===Number(item))
//                 totalAmount += cartItems[item] * itemInfo.new_price;          
//              }
//         }
//         return totalAmount;
//     }

//     const getTotalCartItems = () =>{
//         let totalItem = 0;
//         for(const item in cartItems)
//         {
//             if(cartItems[item]>0)
//             {
//                 totalItem+= cartItems[item];
//             }
//         }
//         return totalItem;
//     }


//     const contextValue = {getTotalCartItems,getTotalCartAmount,all_product,cartItems,addToCart,removeFromCart};
//     return (
//         // value={contextValue}
//         <ShopContext.Provider
//         value={{
//             cartItems,
//             addTocart,
//             removeFormCart,
//             clearCart,//this must be here
//             getTotalItems,
//         }} >
//             {children}
//         {/* </ShopContext.Provider>
//         <ShopContext.Provider
//         value={{
//             cartItems,
//             addToCart,
//             removeFromCart,
//             clearCart,
//             getTotalItems,

//         }} */}
//         </ShopContext.Provider>

//     );
// };

// export default ShopContextProvider

// import React, { createContext, useState } from "react";
// import all_product from '../Components/Assets/all_product';

// export const ShopContext = createContext(null);

// // Optional: initialize cart with product IDs and zero quantity
// const getDefaultCart = () => {
//   let cart = {};
//   for (let index = 0; index < all_product.length; index++) {
//     cart[all_product[index].id] = 0;
//   }
//   return cart;
// };

// const ShopContextProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState(getDefaultCart());

//   const addToCart = (itemId) => {
//     setCartItems((prev) => ({
//       ...prev,
//       [itemId]: prev[itemId] + 1 || 1, // handles NaN
//     }));
//   };

//   const removeFromCart = (itemId) => {
//     setCartItems((prev) => ({
//       ...prev,
//       [itemId]: Math.max(prev[itemId] - 1, 0), // prevents negative values
//     }));
//   };

//   const clearCart = () => {
//     setCartItems(getDefaultCart());
//   };

//   const getTotalCartAmount = () => {
//     let totalAmount = 0;
//     for (const item in cartItems) {
//       if (cartItems[item] > 0) {
//         let itemInfo = all_product.find(
//           (product) => product.id === Number(item)
//         );
//         totalAmount += cartItems[item] * itemInfo.new_price;
//       }
//     }
//     return totalAmount;
//   };

//   const getTotalCartItems = () => {
//     let totalItem = 0;
//     for (const item in cartItems) {
//       totalItem += cartItems[item];
//     }
//     return totalItem;
//   };

//   // This is the value your app will consume using useContext(ShopContext)
//   const contextValue = {
//     cartItems,
//     addToCart,
//     removeFromCart,
//     clearCart,
//     getTotalCartAmount,
//     getTotalCartItems,
//     all_product,
//   };

//   return (
//     <ShopContext.Provider value={contextValue}>
//       {children}
//     </ShopContext.Provider>
//   );
// };

// export default ShopContextProvider;

import React, { createContext, useState } from "react";
import all_product from '../Components/Assets/all_product';

export const ShopContext = createContext(null);

// Optional: initialize cart with product IDs and zero quantity
const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length; index++) {
    cart[all_product[index].id] = 0;
  }
  return cart;
};

const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] + 1 || 1, // handles NaN
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max(prev[itemId] - 1, 0), // prevents negative values
    }));
  };

  const clearCart = () => {
    setCartItems(getDefaultCart());
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = all_product.find(
          (product) => product.id === Number(item)
        );
        totalAmount += cartItems[item] * itemInfo.new_price;
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItem = 0;
    for (const item in cartItems) {
      totalItem += cartItems[item];
    }
    return totalItem;
  };

  // This is the value your app will consume using useContext(ShopContext)
  const contextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalCartAmount,
    getTotalCartItems,
    all_product,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
