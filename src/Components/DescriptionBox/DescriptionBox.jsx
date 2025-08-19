import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews (122)</div>
        </div>
        <div className="descriptionbox-description">
            <p>
                An e-commerce website is an online platform that facilitate
                buying and selling of products or services over the internet
                serves an a virtual marketplace where businesses and individuals can
                showcase their product, interact with customers, and conduct transactions.
            </p>
            <p>
                E-commerce websites typically include features such as product listings, shopping carts, secure payment gateways,
                user accounts, and order tracking. They can cater to various business models, including Business-to-Consumer (B2C),
                Business-to-Business (B2B), and Consumer-to-Consumer (C2C).
            </p>
        </div>
    </div>
  )
}

export default DescriptionBox