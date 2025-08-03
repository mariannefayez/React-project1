import React from 'react'

export default function Cards(props) {
let {img}=props

  return (
    <>
    <div className='food col-md-6 col-lg-4 overflow-hidden'>
<div className="inner position-relative" data-bs-toggle="modal" data-bs-target={`#${img.id}`}>

    <img src={img.img} alt="" className='w-100'/>
    <div className="layer position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center ">
<h3>Order now</h3>
    </div>
</div>

    </div>
    
    </>
  )
}
