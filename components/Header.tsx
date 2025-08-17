import Image from 'next/image';
import React from 'react'
import {FiShoppingCart} from 'react-icons/fi';
import { Button } from './ui/button';
import Link from 'next/link';
export default function Header() {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 mx-7 sm:mx-12'>
      <div className='pt-10'>
        {/* left div start */}
        <div className='block space-y-3'>
          <Button className='bg-[#E1EDFF] text-[#0016FF] pt-3 pb-3 pr-5 pl-5 rounded-lg'>Sale 70%</Button>
          <h1 className='text-[#212121] md:text-6xl font-bold sm:text-xl sm:text-center md:text-left'>An Industrial Take <br/> on Streetwear</h1>
          <p className='text-[#666691] text-xl  md:pl-1 md:pr-1 sm:pl-5 sm:pr-5 pt-5 pb-9'>Anyone can beat you but no <br/> one can  beat your outfit as long <br/> as you wear Dine outfits.</p>
          <Button className='text-white bg-[#212121] space-x-5 text-lg sm:pt-1 sm:pb-1 md:pt-2 md:pb-2 sm:pl-2 sm:pr-2 md:pl-4 md:pr-4 flex'>
            <FiShoppingCart className='' size={20} />
            <p><Link href={{ pathname: '/Allproducts'}}>Start Shopping</Link> </p>
            
          </Button>
        </div>
        <div className='grid sm:grid-cols-2 space-y-4 pt-20 mx-16'>
          <div className='flex space-x-8'>
            <Image src={"/bazaar.webp"} alt='image in header of website' width={100} height={50} />
            <Image src={"/logo2.webp"} alt='image in header of website' width={100} height={50} />
          </div>
          <div className='flex space-x-8'>
            <Image src={"/logo3.webp"} alt='image in header of website' width={100} height={50} />
            <Image src={"/logo4.webp"} alt='image in header of website' width={100} height={50} />
          </div>
        </div>
        {/* left div end */}
      </div>
      <div className='bg-[#FFECE3] hidden md:flex rounded-full py-[-30px] mr-20'>
        {/* right div start */}
        <Image src={"/home_model.webp"} alt='image in header of website' width={600} height={600} />
        {/* right div end */}
      </div>
    </div>
  );
}


