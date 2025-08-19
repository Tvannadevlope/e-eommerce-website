// import "./App.css";
// import Navbar from "./Components/Navbar/Navbar";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Product from "./Pages/Product";
// import Shop from "./Pages/Shop";
// import Cart from "./Pages/Cart";
// import ShopCategory from "./Pages/ShopCategory";
// import Footer from "./Components/Footer/Footer";
// import men_banner from "./Components/Assets/banner_mens1.png";
// import women_banner from "./Components/Assets/banner_women1.png";
// import kid_banner from "./Components/Assets/banner_kids1.png";
// import LoginPage from "../src/Pages/LoginPage";

// import RegisterForm from "./Pages/RegisterForm";
// import CartItems from "./Components/CartItems/CartItems";
// import Payment from "./Components/Payment/Payment";
// import PaymentSuccess from "./Components/Payment/PaymentSuccess";

// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/shop" element={<Shop />} />
//           <Route
//             path="/mens"
//             element={<ShopCategory banner={men_banner} category="men" />}
//           />
//           <Route
//             path="/womens"
//             element={<ShopCategory banner={women_banner} category="women" />}
//           />
//           <Route
//             path="/kids"
//             element={<ShopCategory banner={kid_banner} category="kid" />}
//           />
//           <Route path="/product" element={<Product />}>
//             <Route path=":productId" element={<Product />} />
//           </Route>
//           <Route path="/cart" element={<Cart />} />
//           {/* <Route path="/login" element={<Login />} />  */}
//           {/* Add the LoginPage route */}
//           <Route path="/login" element={<LoginPage />} ></Route>
//           <Route path="/register" element={<RegisterForm />} />
//           {/* <Route path="/LoginPage" element={<LoginPage />} />
//           <Route path="/registerForm" element={<RegisterForm />} /> */}

//           {/* Payment routes */}
//           <Route path="/cart" element={<CartItems />} />
//           <Route path="/payment" element={<Payment />} />
//           <Route path="/PaymentSuccess" element={<PaymentSuccess />} />
//         </Routes>
//         <Footer />
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './Components/Navbar/Navbar';
// import Shop from './Pages/Shop';
// import Cart from './Pages/Cart';
// import PaymentSuccess from './Pages/PaymentSuccess';
// import './App.css';

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Shop />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/success" element={<PaymentSuccess />} />
//         {/* Add other routes as needed */}
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// // // App.jsx
// import "./App.css";
// import Navbar from "./Components/Navbar/Navbar";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Product from "./Pages/Product";
// import Shop from "./Pages/Shop";
// import Cart from "./Pages/Cart";
// import ShopCategory from "./Pages/ShopCategory";
// import Footer from "./Components/Footer/Footer";
// import men_banner from "./Components/Assets/banner_mens1.png";
// import women_banner from "./Components/Assets/banner_women1.png";
// import kid_banner from "./Components/Assets/banner_kids1.png";
// import LoginPage from "./Pages/LoginPage";
// import RegisterForm from "./Pages/RegisterForm";
// import CartItems from "./Components/CartItems/CartItems";
// import Payment from "./Components/Payment/Payment";

// function App() {
//   return (
//     <div>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Shop />} />
//           <Route
//             path="/mens"
//             element={<ShopCategory banner={men_banner} category="men" />}
//           />
//           <Route
//             path="/womens"
//             element={<ShopCategory banner={women_banner} category="women" />}
//           />
//           <Route
//             path="/kids"
//             element={<ShopCategory banner={kid_banner} category="kid" />}
//           />
//           <Route path="/product/:productId" element={<Product />} />

//           <Route path="/cart" element={<CartItems />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/register" element={<RegisterForm />} />
//           <Route path="/payment" element={<Payment />} />
//         </Routes>
//         <Footer />
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;

import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Product from "./Pages/Product";
import Shop from "./Pages/Shop";
import Cart from "./Pages/Cart";
import ShopCategory from "./Pages/ShopCategory";
import Footer from "./Components/Footer/Footer";
import men_banner from "./Components/Assets/banner_mens1.png";
import women_banner from "./Components/Assets/banner_women1.png";
import kid_banner from "./Components/Assets/banner_kids1.png";
import CartItems from "./Components/CartItems/CartItems";
import Payment from "../src/Components/Payment/Payment";
import PaymentSuccess from './Components/Payment/PaymentSuccess';
import ProductList from './Pages/ProductList';
import LoginPage from './Pages/LoginPage';
import RegisterPage from './Pages/RegisterPage';



function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route
            path="/mens"
            element={<ShopCategory banner={men_banner} category="men" />}
          />
          <Route
            path="/womens"
            element={<ShopCategory banner={women_banner} category="women" />}
          />
          <Route
            path="/kids"
            element={<ShopCategory banner={kid_banner} category="kid" />}
          />
          <Route path="/product" element={<Product />}>
            <Route path=":productId" element={<Product />} />
            
          </Route>
          <Route path="/cart" element={<Cart />} />
          <Route path="/cart" element={<CartItems />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/success" element={<PaymentSuccess />} />

          <Route path="/" element={<ProductList />} />
          <Route path="/Login" element={<LoginPage />} />
          <Route path="/Register" element={<RegisterPage />} />

        </Routes>
        <Footer />
      </BrowserRouter>
      
    </div>
  );
}
export default App;