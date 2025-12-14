import React from 'react'

export default function About() {
  return <>
    <div className="body vh-100 bg-green d-flex flex-column align-items-center justify-content-center">
      <div className="container">
        <h2 className='text-center text-white fw-bold fs-1 mt-5 pt-5'>ABOUT COMPONENT</h2>
        {/* <i class="fa-solid fa-star text-white"></i> */}
        <div className="info d-flex ">
          <p className='p-4 ms-5 text-white'>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          <p className='p-4 me-5 text-white'>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>

      </div>
    </div>


  </>
}
