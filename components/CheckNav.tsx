"use client"
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import Link from "next/link";
import Image from "next/image";
import { CiSearch } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";
export const CheckNav = () => {
    const [toggle, setToggle] = useState(true);
  
    return (
  
  
  
      <section className="bg-[#FFFFFF]">
      <div className="flex justify-between  mx-12 items-center">
      <Link href={{ pathname: '/Home'}}> <Image  src={"/Logo.webp"} alt='logo of website' width={150} height={150}/></Link>
     
        <ul className=" m-7 md:flex hidden text-[#000000]">

          
    <li className="mx-2 text-xl  "><Link href={{ pathname: '/Female'}}>Female</Link> </li>
    <li className="mx-2 text-xl  "><Link href={{ pathname: '/Male'}}>Male</Link> </li>
    <li className="mx-2 text-xl "><Link href={{ pathname: '/Kids'}}>Kids</Link> </li>
    <li className="mx-2 text-xl  "><Link href={{ pathname: '/Allproducts'}}>Allproducts</Link> </li>    
           </ul>

           <div className=' md:flex hidden space-x-2  items-center '>
                     <CiSearch/>
                     <input type="text" placeholder="What you looking for"></input>
                    </div>
                    <div className='bg-slate-100 hidden md:flex rounded-full p-4 '>
                         <FiShoppingCart/>
                         <div className="rounded-full p-1 translate-x-20 translate-y-10 bottom-0   ">0</div>
                     </div>

        <div
          className="pr-5 md:hidden z-10"
          onClick={() => {
            setToggle(!toggle);
            console.log(toggle);
          }}
        >
          {toggle ? <GiHamburgerMenu size={30} /> : <RxCross2 size={30} />}
        </div>
        {/* overlay starts here */}
        {!toggle && (
          <div className="fixed top-0 left-0 bg-[#FFFFFF] h-screen text-black w-full flex items-center justify-center">
            <ul className=" m-7    ">
            <li className="mx-2 text-xl  "><Link href={{ pathname: '/Female'}}>Female</Link> </li>
    <li className="mx-2 text-xl  "><Link href={{ pathname: '/Male'}}>Male</Link> </li>
    <li className="mx-2 text-xl "><Link href={{ pathname: '/Kids'}}>Kids</Link> </li>
    <li className="mx-2 text-xl  "><Link href={{ pathname: '/Allproducts'}}>Allproducts</Link> </li>    
    
            </ul>
          </div>
        )}
        {/* overlay ends here */}
      </div>
    </section>

    );
        };