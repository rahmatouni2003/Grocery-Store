import React, { useEffect, useState } from "react";
import { GoHeartFill } from "react-icons/go";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoSearch } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";
import { TbMenu3 } from "react-icons/tb";
import { Link } from "react-router-dom";
function Navbar() {
  const [showMenu , setShowMenu] = useState(false)
  const toggleMenu = () =>{
    setShowMenu(!showMenu)
  }
  const [IsScrolled , setIsScrolled] = useState(false)
  useEffect(() =>{
    const handleScroll = () =>{
        setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll' , handleScroll)
    return () => window.removeEventListener('scroll' , handleScroll)
  },[])
  return (
    <header className={`bg-white fixed top-0 right-0 left-0 z-50  ${IsScrolled ? 'drop-shadow-[0_4px_15px_rgba(0,0,0,.1)]' : ''}`}>
      <nav className=" max-w-[1400px] mx-auto md:h-[14vh] h-[12vh] px-20 items-center flex justify-between">
        <Link to="/" className="text-3xl font-semibold">
          Gr<span className="text-orange-500">O</span>cify
        </Link>
        <ul className=" items-center gap-x-15 md:flex hidden">
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-orange-500"
            >
              Home{" "}
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              About Us{" "}
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              {" "}
              Process{" "}
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              Contact Us{" "}
            </a>
          </li>
        </ul>
        
        <div  className='flex items-center gap-x-5'>
            <div  className='md:flex p-1 border-2 border-orange-500 rounded-full hidden' >
                <input type="text" id="text" placeholder="Search..." autoComplete="off" className="h-[5vh] px-3 focus:outline-none "/>
                <button className= "bg-gradient-to-b from-red-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl"><IoSearch /></button>
            </div>
          <a
            href="#"
            className=" text-zinc-800 text-2xl ml-3"  
          >
            <GoHeartFill />{" "}
          </a>
          <a
            href="#"
            className=" text-zinc-800 text-2xl"  
          >
            <RiShoppingBag4Fill />
          </a>
            <a onClick={toggleMenu}
            href="#"
            className=" text-zinc-800 text-3xl md:hidden"  
          >
            {showMenu ?  <TbMenu3 /> : <TbMenu2/> }
            
          </a>  
        </div>
        {/* mobile menu */}
         <ul className={` items-center gap-x-15 flex md:hidden p-10 top-30 -left-full absolute flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl shadow-xl rounded-xl transform -translate-x-1/2 transition-all duration-400 ${showMenu ? `left-1/2` :""}`}>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-orange-500"
            >
              Home{" "}
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              About Us{" "}
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              {" "}
              Process{" "}
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              Contact Us{" "}
            </a>
          </li>
          <li  className='flex p-1 border-2 border-orange-500 rounded-full md:hidden' >
                <input type="text" id="text" placeholder="Search..." autoComplete="off" className="h-[5vh] px-3 focus:outline-none "/>
                <button className= "bg-gradient-to-b from-red-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl"><IoSearch /></button>
            </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
