import React from 'react'
import checked from '../assets/check1.svg'
import minus from '../assets/minus.svg'

const Pricing = () => {
  return (
  <section className='container mx-auto  max-sm:ms-0 mt-12'>
    <div className='text-center my-6'>
        <h1 className='font-bold text-green-400 text-3xl'>Pricing</h1>
        <p className='text-2xl'>offers multiple package for Monthly and yearly SubScription</p>
        <p className='text-2xl'> Featured plans are here</p>
    </div>


    <div className='grid grid-cols-3 gap-2 ml-15 mobile-450 tab-950 tab-768  max-md:ms-10'>
        <div className=' relative border-4 border-indigo-600 border-dashed bg-gray-300  w-80 rounded-2xl hover:shadow-2xl text-center  mobile-450 max-[1020px]:my-5 ' >
            <h1 className='font-bold text-5xl'>$99</h1>
          
           <h2 className='text-green-500 mb-3'>Basic</h2>
            <p>All the basic feature here</p>
            <ul className='ml-4 mb-4'>
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={checked} alt="" />
                    </div>
                    <div>
                        Core Business System
                    </div>
                </li>
           
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={checked} alt="" />
                    </div>
                    <div>
                        Medium Business System
                    </div>
                </li>
        
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={minus} alt="" />
                    </div>
                    <div>
                        Customize System
                    </div>
               <button className='bg-indigo-500 text-white px-6 py-2 rounded-full mt-6 absolute transform translate-x-15 translate-y-5'>Get Started</button>

                </li></ul>

        </div>


        <div className=' relative border-4 border-indigo-600 border-dashed bg-gray-300  w-80 rounded-2xl hover:shadow-2xl text-center  mobile-450 max-[1020px]:my-5'>
            <h1 className='font-bold text-5xl'>$199</h1>
          
           <h2 className='text-green-500 mb-3'>Gold</h2>
            <p>All the Gold feature here</p>
            <ul className='ml-4 mb-5 '>
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={checked} alt="" />
                    </div>
                    <div>
                        Core Business System
                    </div>
                </li>
            
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={checked} alt="" />
                    </div>
                    <div>
                        Medium Business System
                    </div>
                </li>
            
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={minus} alt="" />
                    </div>
                    <div>
                        Customize System
                    </div>
                      <button className='bg-indigo-500 text-white px-6 py-2 rounded-full mt-6 absolute transform translate-x-15 translate-y-5'>Get Started</button>
                   </li></ul>

        </div>


        <div className=' relative border-4 border-indigo-600 border-dashed bg-gray-300  w-80 rounded-2xl hover:shadow-2xl text-center  mobile-450 max-[1020px]:my-5'>
            <h1 className='font-bold text-5xl'>$299</h1>
          
           <h2 className='text-green-500 mb-3'>Premium</h2>
            <p>All the Premium feature here</p>
            <ul className='ml-4 mb-5'>
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={checked} alt="" />
                    </div>
                    <div>
                        Core Business System
                    </div>
                </li>
          
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={checked} alt="" />
                    </div>
                    <div>
                        Medium Business System
                    </div>
                </li>
        
                <li className='flex items-center mt-4'>
                    <div >
                        <img className=" h-6 w-6 text-indigo-500"src={minus} alt="" />
                    </div>
                    <div>
                        Customize System
                    </div>
                    <button className='bg-indigo-500 text-white px-6 py-2 rounded-full mt-6 absolute transform translate-x-15 translate-y-5'>Get Started</button>

                </li></ul>

        </div>

    </div>

{/* Story Updated................................... */}
<div className='mt-10'>


     <div className='text-center '>

            <h1>Reacent Updated </h1>
            <h1 className='text-5xl'> 
                Featured Stories 
            </h1>
    </div>


    <div className='grid grid-cols-3 gap-4 mt-6 tab-950 mobile-450 tab-768'>
        <div className='bg-gray-300 rounded-2xl text-center hover:shadow-2xl'>
            <img className='mt-4 w-full h-60 rounded-2xl p-3' src="https://picsum.photos/200/300.jpg" alt="" />
            <h1 className='text-2xl mt-4 text-indigo-500'>Gogoole Ranking</h1>
            <p className='font-thin mt-4 mb-4 '>Make it evrything with Good habits</p>
            <a href="#" className='font-bold text-indigo-500 hover:text-black'>Read More</a>
        </div>
       
        <div className='bg-gray-300 rounded-2xl text-center hover:shadow-2xl'>
            <img className='mt-4 w-full h-60 rounded-2xl p-3' src="https://picsum.photos/200/300.jpg" alt="" />
            <h1 className='text-2xl mt-4 text-indigo-500'>Communication</h1>
            <p className='font-thin mt-3 mb-4'>Communication Is Best Act for YourSelf Prove</p>
              <a href="#" className='font-bold text-indigo-500 hover:text-black'>Read More</a>
        </div>
       
        <div className='bg-gray-300 rounded-2xl text-center hover:shadow-2xl'>
            <img className='mt-4 w-full h-60 rounded-2xl p-3' src="https://picsum.photos/200/300.jpg" alt="" />
            <h1 className='text-2xl mt-4 text-indigo-500'>Remote Working</h1>
            <p className='font-thin mt-3 mb-4'>Working is Culture Of Our Find the identities</p>
              <a href="#" className='font-bold text-indigo-500  hover:text-black'>Read More</a>
        </div>
       
    </div>
</div>

   
  </section>
  )
}

export default Pricing