import React from 'react'
import image from '../assets/image1.png'

const Contact = () => {
  return (
    <>
     <section>
      <div className='ca-1'>
        <h3>
            Get in Touch with Us
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. At ipsa pariatur ea assumenda necessitatibus sit dolores? Error ea magni eaque!
        </p>
        <button>Contact Us</button>
      </div>
      <div className='ca-2'>
        <img src={image} alt="" />
      </div>

     </section>
      
    </>
  )
}

export default Contact