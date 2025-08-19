import React, { useContext, useState } from 'react'
import './CSS/ShopCategory.css'
import { ShopContext } from '../Context/ShopContext'
import dropdown_icon from '../Components/Assets/dropdown.png'
import Item from '../Components/Item/Item'

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext)
  const [showAll, setShowAll] = useState(false)

  // Filter products by category first
  const categoryProducts = all_product.filter(item => item.category === props.category)

  // Decide which products to show based on showAll state
  const productsToShow = showAll ? categoryProducts : categoryProducts.slice(0, 12)

  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={props.banner} alt="" />
      <div className="shopcategory-indexShort">
        <p>
          <span>Showing {productsToShow.length} </span> out of {categoryProducts.length} products 
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="shopcategory-products">
        {productsToShow.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
      {!showAll && categoryProducts.length > 12 && (
        <div
          className="shopcategory-loadmore"
          onClick={() => setShowAll(true)}
          style={{ cursor: 'pointer' }}
        >
          Explore More
        </div>
      )}
    </div>
  )
}

export default ShopCategory

// import React, {useContext ,useState} from 'react'
// import './CSS/ShopCategory.css'
// import { ShopContext } from '../Context/ShopContext'
// import dropdown_icon from '../Components/Assets/dropdown.png'
// import Item from '../Components/Item/Item'
// const ShopCategory = (props) => {
//   const {all_product} = useContext(ShopContext);
//   const [showAll, setShowAll] = useState(false)

//   //filter products by category first
//   const categoryProducts = all_product.filter(item => item.category === props.category)

//   //decide which products to show based on showAll state
//   const productsToShow = showAll ? categoryProducts : categoryProducts.slice(0, 12);
//   return (
//     <div className='shop-category'>
//         <img className='shopcategory-banner' src={props.banner} alt="" />
//         {/* <div className="shopcategory-indexShort">
//           <p>
//             <span>Showing 1-12 {productsToShow.length}</span> out of {categoryProducts.length} products 
//           </p>
//           <div className="shopcategory-sort">
//             Sort by <img src={dropdown_icon} alt="" />
//           </div>
//         </div> */}
//         <div className="shopcategory-indexShort">
//           <p>
//             <span>Showing 1-{productsToShow.length}</span> out of {categoryProducts.length} products
//           </p>
//           <div className="shopcategory-sort">
//             Sort by <img src={dropdown_icon} alt="" />
//           </div>
//         </div>
//         <div className="shopcategory-products">
//           {productsToShow.map((item, i) => (
//             <Item
//               key={i}
//               id={item.id}
//               name={item.name}
//               image={item.image}
//               new_price={item.new_price}
//               old_price={item.old_price}
//             />
//           ))}
//         </div>
//          {!showAll && categoryProducts.length > 12 && (
//         <div
//           className="shopcategory-loadmore"
//           onClick={() => setShowAll(true)}
//           style={{ cursor: 'pointer' }}
//         >
//           Explore More
//         </div>
//       )}
//     </div>
//   )
// }

// export default ShopCategory