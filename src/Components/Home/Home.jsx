import React from 'react'
import './Home.css'
import logo from "../../assets/imgi_1_avataaars.svg"
export default function Home() {
    
  return <>
    <div className="body vh-100 bg-green d-flex flex-column align-items-center justify-content-center">
      <div className="myimg">
        <img src={logo} className='w-85 ps-5 pt-5' alt="" />
      </div>
      <h2 className='text-capitalize text-white fw-bold fs-1 pt-4'>START FRAMEWORK</h2>
      <i class="fa-solid fa-star text-white my-3 "></i>
      <span className='text-white'>Graphic Artist - Web Designer - Illustrator</span>


    </div>

  </>
}
