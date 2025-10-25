import React from 'react'
import fb from '../assets/facebook-svgrepo-com.svg';
import insta from '../assets/instagram-svgrepo-com.svg';
import inn from '../assets/linkedin-svgrepo-com.svg'

const Footer = () => {
  return (
<>
<footer className=' mt-12 '>

    <div className='bg-red-200 mx-auto justify-center  flex flex-col md:flex-row pt-5'>
        {/* 25%.. */}
        <div className='w-1/4'>
            <p className='font-medium text-xl max-md:mx-30'>Copyright@shika</p>
        </div>
        {/* 50%.. */}
        <div className='w-1/2 flex max-md:mx-20 max-md:my-5'>
            <div className='pr-10'>
                <h2 className='font-bold mb-2'>Links</h2>
                <ul>
                    <li>
                          <a href="#">Products</a>
                    </li>
                    <li>
                          <a href="#">About</a>
                    </li>
                    </ul>
            </div>
            <div className='pr-10'>
                <h2 className='font-bold'>Links</h2>
                <ul>
                    <li>
                          <a href="#">Products</a>
                    </li>
                    <li>
                          <a href="#">About</a>
                    </li>
                    </ul>
            </div>
            <div className='pr-10'>
                <h2 className='font-bold'>Links</h2>
                <ul>
                    <li>
                          <a href="#">Products</a>
                    </li>
                    <li>
                          <a href="#">About</a>
                    </li>
                    </ul>
            </div>
        </div>



        {/* social links */}
 <div className='w-1/4 flex gap-4 justify-end max-md: mx-40'>
 <button>
    <img className='w-12 ' src={fb} alt="" />
    </button>
 <button>
    <img  className='w-12'  src={insta} alt="" />
    </button>
 <button>
    <img   className='w-12' src={inn} alt="" />
    </button>
    </div>

    </div>



</footer>

 </>
  )
}

export default Footer