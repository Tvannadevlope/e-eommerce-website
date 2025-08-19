import React ,{useContext} from 'react'
import {ShopContext} from '../Context/ShopContext'
import {useParams} from 'react-router-dom';
import Breadcrum from '../Components/Breadcrums/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';

const Product = () => {
  const {all_product}= useContext(ShopContext);
  const {productId} = useParams();
  const product = all_product.find((e)=> e.id === Number(productId));

  return (
    <div>
      <Breadcrum product={product}/>
      <ProductDisplay product={product}/>
      <DescriptionBox/>
      <RelatedProducts/>

    </div>
  )
}

export default Product
// import React ,{useContext} from 'react'
// import {ShopContext} from '../Context/ShopContext'
// import {useParams} from 'react-router-dom';
// import Breadcrum from '../Components/Breadcrums/Breadcrum';
// import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
// import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
// import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';

// const Product = () => {
//   const {all_product}= useContext(ShopContext);
//   const {productId} = useParams();
//   const product = all_product.find((e)=> e.id === Number(productId));

//   return (
//     <div>
//       <Breadcrum product={product}/>
//       <ProductDisplay product={product}/>
//       <DescriptionBox/>
//       <RelatedProducts/>

//     </div>
//   )
// }

// export default Product

// Product.jsx
// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import Breadcrum from '../Components/Breadcrums/Breadcrum';
// import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
// import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
// import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';
// import { getProductById } from '../api/productService';

// const Product = () => {
//   const { productId } = useParams();
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       const res = await getProductById(productId);
//       setProduct(res?.attributes ? {
//         id: res.id,
//         ...res.attributes
//       } : null);
//     };
//     fetchProduct();
//   }, [productId]);

//   if (!product) return <div>Loading...</div>;

//   return (
//     <div>
//       <Breadcrum product={product} />
//       <ProductDisplay product={product} />
//       <DescriptionBox />
//       <RelatedProducts />
//     </div>
//   );
// };

// export default Product;
