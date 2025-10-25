import React from 'react'
import hero from '../assets/hero.png'

const Herosection = () => {
  return (
   <> 
   <div className='container mx-auto mt-12 flex flex-col md:flex-row'>
    <div  className=' md:w-1/2  text-center'>
        <p className='mt-6 font-medium'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
        <button className='bg-blue-900 text-white px-6 py-2 rounded-full mt-6'>Grt Started</button>
    </div>

    <div className='  md:w-1/2'>
        <img className='mx-auto ' src={hero} alt="" />
        
    </div>
    
    
    </div>  </>
  )
}

export default Herosection