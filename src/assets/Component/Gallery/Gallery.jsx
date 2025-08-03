import React from 'react'
import img2 from'../../../assets/Imags/img2.jpg'
import img3 from'../../../assets/Imags/img3.jpg'
import img4 from'../../../assets/Imags/img4.jpg'
import img5 from'../../../assets/Imags/img5.jpg'
import img6 from'../../../assets/Imags/img6.jpg'
import img1 from'../../../assets/Imags/img1.jpg'
import Cards from '../Cards/Cards'


export default function Gallery() {
 let images=[
  {id:'img1',img:img1},
  {id:'img2',img:img2},
  {id:'img3',img:img3},
  {id:'img4',img:img4},
  {id:'img5',img:img5},
  {id:'img6',img:img6}
 ]
 
 
 
  return (
    <>
   <div className="gallery min-vh-100 mt-5 ">
     <div className="container pt-3 ">
      <div className="row g-3">

        {images.map(img=><Cards key={img.id} img={img}/>)}
        {images.map(img => (
              <div key={img.id}>
                <div
                  className="modal fade"
                  id={img.id}
                  
                >
                  <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                     
                      <div className="modal-body text-center p-0">
                        <img src={img.img} alt="" className="w-100  rounded" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
      </div>
    </div>
   </div>
    
    
    </>
  )
}
