import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='container mx-auto bg-green-200'>
      <nav className='flex justify-between items-center p-4 relative'>
        {/* Logo */}
        <div className='h-16 w-16'>
          <img
            className='rounded-full'
            src="https://picsum.photos/seed/picsum/200"
            alt="logo"
          />
        </div>

        {/* Hamburger Button for mobile */}
        <button
          className='md:hidden block text-green-800'
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className='w-8 h-8'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
            xmlns='http://www.w3.org/2000/svg'
          >
            {isOpen ? (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M6 18L18 6M6 6l12 12'
              />
            ) : (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M4 6h16M4 12h16M4 18h16'
              />
            )}
          </svg>
        </button>

        {/* Menu */}
        <ul
          className={`flex-col md:flex md:flex-row md:items-center md:static absolute bg-green-200 w-full left-0 md:w-auto md:space-x-6 transition-all duration-300 ${
            isOpen ? 'top-20 flex' : 'top-[-500px] hidden'
          }`}
        >
          <li><a href="#" className='nav-list block py-2 px-4 md:p-0'>Service</a></li>
          <li><a href="#" className='nav-list block py-2 px-4 md:p-0'>Pricing</a></li>
          <li><a href="#" className='nav-list block py-2 px-4 md:p-0'>About</a></li>
          <li><a href="#" className='nav-list block py-2 px-4 md:p-0'>Contact</a></li>
          <li>
            <button className='bg-green-500 font-medium px-6 py-2 rounded-full text-white hover:bg-blue-400 mt-2 md:mt-0'>
              Sign Up
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
