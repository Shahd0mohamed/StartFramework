import React from 'react'
import './Portfolio.css'
import homeImage from "../../assets/imgi_1_poert1.png"
import cakeImage from "../../assets/imgi_2_port2.png"
import shopImage from "../../assets/imgi_3_port3.png"


export default function Portfolio() {
  return<>
  <div className="body py-section">
    <div className="container">
      <div className="row gy-2">
        <h2 className='text-center fs-1 fw-bold'>PORTFOLIO COMPONENT</h2>
         <div className="icon d-flex justify-content-center pt-2">
          <i class="fa-solid fa-star mb-2"></i>
        </div>

        <div className="col-4 p-4">
          <div className="myimage position-relative">
            <div className="inner">
              <img className='w-100  rounded-3' src={homeImage} alt="" />
            </div>
            <div className="layer position-absolute rounded-3 w-100 top-0 end-0 d-flex justify-content-center align-items-center">
              <i className="fa-solid fa-plus text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-4 p-4">
          <div className="myimage position-relative">
            <div className="inner">
              <img className='w-100  rounded-3' src={cakeImage} alt="" />
            </div>
            <div className="layer position-absolute rounded-3 w-100 top-0 end-0 d-flex justify-content-center align-items-center">
              <i className="fa-solid fa-plus text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-4 p-4">
          <div className="myimage position-relative">
            <div className="inner">
              <img className='w-100  rounded-3' src={shopImage} alt="" />
            </div>
            <div className="layer position-absolute rounded-3 w-100 top-0 end-0 d-flex justify-content-center align-items-center">
              <i className="fa-solid fa-plus text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-4 p-4">
          <div className="myimage position-relative">
            <div className="inner">
              <img className='w-100  rounded-3' src={homeImage} alt="" />
            </div>
            <div className="layer position-absolute rounded-3 w-100 top-0 end-0 d-flex justify-content-center align-items-center">
              <i className="fa-solid fa-plus text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-4 p-4">
          <div className="myimage position-relative">
            <div className="inner">
              <img className='w-100  rounded-3' src={cakeImage} alt="" />
            </div>
            <div className="layer position-absolute rounded-3 w-100 top-0 end-0 d-flex justify-content-center align-items-center">
              <i className="fa-solid fa-plus text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-4 p-4">
          <div className="myimage position-relative">
            <div className="inner">
              <img className='w-100  rounded-3' src={shopImage} alt="" />
            </div>
            <div className="layer position-absolute rounded-3 w-100 top-0 end-0 d-flex justify-content-center align-items-center">
              <i className="fa-solid fa-plus text-white"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  </>
}
