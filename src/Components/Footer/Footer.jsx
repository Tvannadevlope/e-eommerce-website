import React from 'react'
import './Footer.css'
import instagram_icon from '../Assets/iglogo.png'
import facebook_icon from '../Assets/fblogo.png'
import pinterest_icon from '../Assets/plogo.png'

const Footer = () => {
  return (
    <div className='footer'>
        <ul className='footer-links'>
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className="footer-social-icon">
        <div className="footer-icons-container">
            <a href="https://www.instagram.com/susina12345678/" target="_blank" rel="noopener noreferrer">
            <img src={instagram_icon} alt="Instagram" />
            </a>
        </div>
        <div className="footer-icons-container">
            <a href="https://web.facebook.com/vanna.thy.626188" target="_blank" rel="noopener noreferrer">
            <img src={facebook_icon} alt="Facebook" />
            </a>
        </div>
        <div className="footer-icons-container">
            <a href="https://www.pinterest.com/vannathy009/" target="_blank" rel="noopener noreferrer">
            <img src={pinterest_icon} alt="Pinterest" />
            </a>
        </div>
        </div>
        <div className='footer-address'>
            <iframe 
                title="Google Map - Royal University of Phnom Penh"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15635.061135268586!2d104.88157566232225!3d11.568676901325025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109519fe4077d69%3A0x20138e822e434660!2sRoyal%20University%20of%20Phnom%20Penh!5e0!3m2!1sen!2skh!4v1749098264734!5m2!1sen!2skh" 
                width="1000" 
                height="500" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                />
        </div>  
        <div className="footer-copyright">
            <hr />
            <p>Copyright @ 2025 All Rights Reserved.</p>
        </div>
    </div>
  )
}

export default Footer