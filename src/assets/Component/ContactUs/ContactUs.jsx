import React from 'react'

export default function ContactUs() {
  return (
   <>
   <div className="contact">
   <div className="overlay">
     <div className=" container mt-5 py-5 text-center vh-100">
    
        <h2 className="fw-bold text-light">CONTACT SECTION</h2>
      <div className="d-flex justify-content-center align-items-center gap-2 my-3">
        <div className="bg-light" style={{ width: '50px', height: '3px' }}></div>
        <i className="fa-solid fa-star  text-light"></i>
        <div className="bg-light" style={{ width: '50px', height: '3px' }}></div>
      </div>

      <form className="w-75 mx-auto mt-4 text-start">
        <div className="mb-3">
          <input type="text" className="form-control border border-top-0 my-5 shadow-0" placeholder="userName" />
        </div>
        <div className="mb-3">
          <input type="number" className="form-control border-top-0 my-5" placeholder="userAge" />
        </div>
        <div className="mb-3">
          <input type="email" className="form-control border-top-0 my-5" placeholder="userEmail" />
        </div>
        <div className="mb-4">
          <input type="password" className="form-control border-top-0 my-5" placeholder="userPassword" />
        </div>
        <button type="submit" className="btn btn-success ">send Message</button>
      </form>
    </div>
   </div>
    </div>
 
   </>
  )
}
