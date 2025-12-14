import React from 'react'
import './Contact.css'
export default function Contact() {
  return <>
    <div className="body py-section d-flex flex-column align-items-center justify-content-center">
      <div className="container w-50 ">
        <h2 className='text-center fs-1 fw-bold'>CONTACT SECTION</h2>
        <div className="icon d-flex justify-content-center pt-2">
          <i class="fa-solid fa-star mb-5"></i>
        </div>



        <form className='pt-4'>
          <div className="mb-4  border-0">
            <input type="text" className="form-control lead py-3 px-3" id="UserName" placeholder="UserName" />
          </div>
          <div className="mb-4">
            <input type="number" className="form-control lead py-3 px-3" id="userAge" placeholder="userAge" />
          </div>
          <div className="mb-4">
            <input type="email" className="form-control lead py-3 px-3" id="UserrEmail" placeholder="UserrEmail" />
          </div>
          <div className="mb-4">
            <input type="password" className="form-control lead py-3 px-3" id="userPassword" placeholder="userPassword" />
          </div>
          <button className="btn mt-4 bg-green text-white"> send Message </button>
        </form> 
      </div>
    </div>

  </>
}
