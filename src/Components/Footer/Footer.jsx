import React from 'react'
import './Footer.css'

export default function Footer() {
  return <>
    <div className="footer bg-navcolor">
      <div className=" p-5 ">
        <div className="row text-center text-white p-5">

        <div className="col-4">
          <h2>LOCATION</h2>
          <p>2215 John Daniel Drive</p>
          <span>Clark, MO 65243</span>
        </div>

        <div className="col-4">
          <h2>AROUND THE WEB</h2>
          

          <ul className='footer-ul list-unstyled d-flex justify-content-center mt-4'>
            <li className='mx-3 border-5 border-white rounded-circle bg-transparent'><i class="fs-5 fa-brands fa-facebook pt-2"></i></li>
            <li className='mx-3 border-5 border-white rounded-circle'><i class="fs-5 fa-brands fa-twitter pt-2"></i></li>
            <li className='mx-3 border-5 border-white rounded-circle'><i class="fs-5 fa-brands fa-linkedin-in pt-2"></i></li>
            <li className='mx-3 border-5 border-white rounded-circle'><i class="fs-5 fa-solid fa-globe pt-2"></i></li>
          </ul>
        </div>

        <div className="col-4">
          <h2>ABOUT FREELANCER</h2>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>
      </div>


      <div className="copyright bg-darkblue text-center text-white p-4">
        <p className='m-0'>Copyright © Your Website 2021</p>
      </div>
    </div>
  
  
  
  </>
}
