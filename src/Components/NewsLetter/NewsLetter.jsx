import React from 'react'
import './NewsLetter.css'
const NewsLetter = () => {
  return (
    <div className='newsletter'>
        <h1>Get Exclusive Offers On Your Email</h1>
        <p>Subscribe to our newsletter ans stay updated</p>
        <div>
        <input type="email" placeholder='Your Email ID' />
        <a
          href="https://youtube.com/@vanna-thy?si=4c1FfxBOzPt2HOvS"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button>Subscribe</button>
        </a>
      </div>
    </div>
  )
}

export default NewsLetter