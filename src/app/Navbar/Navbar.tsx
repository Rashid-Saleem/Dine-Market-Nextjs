"use client"
import React from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import Link from "next/link";
import Image from "next/image";
import { CiSearch } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ searchQuery, setSearchQuery }) => {
  const [toggle, setToggle] = React.useState(true);
  const { totalQuantity } = useSelector((state: RootState) => state.cart);

  return (
    <section className="bg-[#FFFFFF]">
      <div className="flex justify-between mx-4 sm:mx-16 md:mx-12 lg:mx-12 items-center">
        <Link href={{ pathname: '/Home' }}>
          <Image src={"/Logo.webp"} alt='logo of website' width={150} height={150} />
        </Link>
        <ul className="m-7 md:flex hidden text-[#000000]">
          <li className="mx-2 text-xl"><Link href={{ pathname: '/Female' }}>Female</Link></li>
          <li className="mx-2 text-xl"><Link href={{ pathname: '/Male' }}>Male</Link></li>
          <li className="mx-2 text-xl"><Link href={{ pathname: '/Kids' }}>Kids</Link></li>
          <li className="mx-2 text-xl"><Link href={{ pathname: '/Allproducts' }}>Allproducts</Link></li>
        </ul>
        <div className='md:flex hidden space-x-2 items-center'>
          <CiSearch />
          {/* Controlled input for search */}
          <input
            type="text"
            placeholder="What you looking for"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {/* Cart Icon for Desktop */}
        <div className="bg-slate-100 hidden md:flex md:space-y-2 rounded-full p-4 hover:scale-110 relative"> 
          <Link href={{ pathname: "/cartcomponent" }}>
            <FiShoppingCart />
          </Link> 
          <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 h-2 w-6 text-center rounded-full bg-[#f02d34] text-white">
            {totalQuantity}
          </span>
        </div>
        
        <div
          className="pr-5 md:hidden z-10 mx-5 pl-3"
          onClick={() => {
            setToggle(!toggle);
          }}
        >
          {toggle ? <GiHamburgerMenu size={30} /> : <RxCross2 size={30} />}
        </div>
        {/* overlay starts here */}
        {!toggle && (
          <div className="fixed top-0 left-0 bg-[#FFFFFF] h-screen text-black w-full flex items-center justify-center">
            <ul className="m-7">
              <li className="mx-2 text-xl"><Link href={{ pathname: '/Female' }}>Female</Link></li>
              <li className="mx-2 text-xl"><Link href={{ pathname: '/Male' }}>Male</Link></li>
              <li className="mx-2 text-xl"><Link href={{ pathname: '/Kids' }}>Kids</Link></li>
              <li className="mx-2 text-xl"><Link href={{ pathname: '/Allproducts' }}>Allproducts</Link></li>
              <li className="mx-2 text-xl relative space-y-4">
                <Link href={{ pathname: '/cartcomponent' }}>
                  <FiShoppingCart />
                </Link>
                <p className="absolute top-0 right-0 text-lg font-semibold bg-red-500 text-black rounded-full w-6 h-6">
                  {totalQuantity}
                </p>
              </li>
            </ul>
          </div>
        )}
        {/* overlay ends here */}
      </div>
    </section>
  );
};



// "use client"
// import React, { useEffect } from "react";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { RxCross2 } from "react-icons/rx";
// import Link from "next/link";
// import Image from "next/image";
// import { CiSearch } from "react-icons/ci";
// import { FiShoppingCart } from "react-icons/fi";
// import { useSelector } from 'react-redux';
// import { RootState } from '../../store';

// export const Navbar = () => {
//   const [toggle, setToggle] = React.useState(true);
  
//   // Use useSelector to get the total quantity from your Redux store
//   const { totalQuantity } = useSelector((state: RootState) => state.cart);

//   return (
//     <section className="bg-[#FFFFFF]">
//       <div className="flex justify-between mx-4 sm:mx-16 md:mx-12 lg:mx-12 items-center">
//         <Link href={{ pathname: '/Home' }}>
//           <Image src={"/Logo.webp"} alt='logo of website' width={150} height={150} />
//         </Link>
//         <ul className="m-7 md:flex hidden text-[#000000]">
//           <li className="mx-2 text-xl"><Link href={{ pathname: '/Female' }}>Female</Link></li>
//           <li className="mx-2 text-xl"><Link href={{ pathname: '/Male' }}>Male</Link></li>
//           <li className="mx-2 text-xl"><Link href={{ pathname: '/Kids' }}>Kids</Link></li>
//           <li className="mx-2 text-xl"><Link href={{ pathname: '/Allproducts' }}>Allproducts</Link></li>
//         </ul>
//         <div className='md:flex hidden space-x-2 items-center'>
//           <CiSearch />
//           <input type="text" placeholder="What you looking for" />
//         </div>
        
//         {/* Cart Icon for Desktop */}
//         <div className="bg-slate-100 hidden md:flex md:space-y-2 rounded-full p-4 hover:scale-110 relative"> 
//           <Link href={{ pathname: "/cartcomponent" }}>
//             <FiShoppingCart />
//           </Link> 
//           <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 h-2 w-6 text-center rounded-full bg-[#f02d34] text-black">
//             {totalQuantity}
//           </span>
//         </div>
        
//         <div
//           className="pr-5 md:hidden z-10 mx-5 pl-3"
//           onClick={() => {
//             setToggle(!toggle);
//           }}
//         >
//           {toggle ? <GiHamburgerMenu size={30} /> : <RxCross2 size={30} />}
//         </div>
//         {/* overlay starts here */}
//         {!toggle && (
//           <div className="fixed top-0 left-0 bg-[#FFFFFF] h-screen text-black w-full flex items-center justify-center">
//             <ul className="m-7">
//               <li className="mx-2 text-xl"><Link href={{ pathname: '/Female' }}>Female</Link></li>
//               <li className="mx-2 text-xl"><Link href={{ pathname: '/Male' }}>Male</Link></li>
//               <li className="mx-2 text-xl"><Link href={{ pathname: '/Kids' }}>Kids</Link></li>
//               <li className="mx-2 text-xl"><Link href={{ pathname: '/Allproducts' }}>Allproducts</Link></li>
//               <li className="mx-2 text-xl relative space-y-4">
//                 <Link href={{ pathname: '/cartcomponent' }}>
//                   <FiShoppingCart />
//                 </Link>
//                 <p className="absolute top-0 right-0 text-lg font-semibold bg-red-500 text-white rounded-full w-6 h-6">
//                   {totalQuantity}
//                 </p>
//               </li>
//             </ul>
//           </div>
//         )}
//         {/* overlay ends here */}
//       </div>
//     </section>
//   );
// };

