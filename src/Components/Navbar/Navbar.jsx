import React, { useState , useContext }from 'react';
import './Navbar.css';

import { Link } from 'react-router-dom';
import logo from '../Assets/logo.png';
import cart_plus_icon from '../Assets/cart_icon1.png';
import { ShopContext } from '../../Context/ShopContext';


const Navbar = () => {

  const [menu,setMenu] = useState("shop");
  const {getTotalCartItems} = useContext(ShopContext);
  return (
    <div className='navbar'>
        <div className='nav-logo'>
            <img src={logo} alt="" />
            <p>BUY GET</p>
        </div>
        <ul className='nav-menu'>
          <li onClick={()=>{setMenu("shop")}}><Link style={{ textDecoration: 'none'}} to='/'>Shop</Link>{menu==="shop"? <hr/>:<></>}</li>
          <li onClick={()=>{setMenu("mens")}}><Link style={{ textDecoration: 'none'}} to='/mens'>Men</Link>{menu==="mens"? <hr/>:<></>}</li>
          <li onClick={()=>{setMenu("womens")}}><Link style={{ textDecoration: 'none'}} to='/womens'>Women</Link>{menu==="womens"? <hr/>:<></>}</li>
          <li onClick={()=>{setMenu("kids")}}><Link style={{ textDecoration: 'none'}} to='/kids'>Kids</Link>{menu==="kids"?<hr/>:<></>}</li>
        </ul>  
        <div className="nav-login-cart">
          <Link to='/login'><button>Login</button></Link>
          <Link to='/cart'><img src={cart_plus_icon} alt="" /></Link>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>  
    </div>
  )
}

export default Navbar

// const Navbar = () => {
//   const [menu, setMenu] = useState("shop");
//   const { getTotalCartItems } = useContext(ShopContext);
//   const user = localStorage.getItem('user');

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     window.location.reload();
//   };

//   return (
//     <div className='navbar'>
//       <div className='nav-logo'>
//         <img src={logo} alt="logo" />
//         <p>BUY GET</p>
//       </div>
//       <ul className='nav-menu'>
//         {/* menu links */}
//       </ul>
//       <div className="nav-login-cart">
//         {user ? (
//           <button onClick={handleLogout}>Logout</button>
//         ) : (
//           <Link to='/login'><button>Login</button></Link>
//         )}
//         <Link to='/cart'><img src={cart_plus_icon} alt="cart" /></Link>
//         <div className="nav-cart-count">{getTotalCartItems()}</div>
//       </div>
//     </div>
//   );
// };
