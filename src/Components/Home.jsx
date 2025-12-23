import React from 'react'
import { useNavigate } from 'react-router-dom';
import image from '../assets/image.jpg';
const Home = () => {
    const navigate = useNavigate();   
  return (
    <>
    <section>
      <div className='part1'>
      <h1>Welcome to Home Page</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque officiis quis sed fuga fugiat quas esse nam rem praesentium nemo? Omnis asperiores incidunt ducimus veniam odio, quis dolor magni sunt.
      </p>
      <button onClick={() => navigate('/about')}>Learn More</button>
      </div>
      <div className='part2'>
        <img src={image} alt="" />
        </div>
    </section>
    </>
  );
}
export default Home
