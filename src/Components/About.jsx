import React from 'react'
import image from '../assets/image2.png'

const About = () => {
  return (
    <>
    <section>
      <div className='ab-1'>
        <h3>Welcome To Our Website</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores nostrum mollitia odit commodi laborum cumque!</p>
       <button onClick={() => navigate('/contact')}>Contact Us</button>
      </div>
      <div className='ab-2'>
        <img src={image} alt="" />
      </div>
    </section>
      
    </>
  )
}

export default About