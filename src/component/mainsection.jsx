import React from 'react'
import web from '../assets/undraw_web-app_141a.svg'
import mobile from '../assets/undraw_mobile-application_uc2q.svg'
import design from '../assets/undraw_proud-designer_1rcm.svg'

const Mainsection = () => {
  return ( 
    <>
    <div className='container mx-auto flex flex-col md:flex-row my-6 gap-10'>
        <div className='md:w-1/3 flex flex-col items-center text-start mx-5  max-sm:mx-10  ' >
            <h1 className='text-xl my-3'>Web development</h1>
            <img className='h-40 w-40 my-2' src={web} alt="" />
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like</p>
        </div>

        <div className='md:w-1/3 flex flex-col items-center text-start max-sm:mx-10'> 
            <h1 className='text-xl my-3'>Mobile development</h1>
            <img src={mobile} className='h-40 w-40 my-2' alt="" />
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like</p>
        </div>

        <div className='md:w-1/3 flex flex-col items-center text-start max-sm:mx-10'>
            <h1 className='text-xl my-3'>Design development</h1>
            <img className='h-40 w-40 my-2' src={design} alt="" />
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like</p>
        </div>
    </div>
    
    
    </>
  )
}

export default Mainsection