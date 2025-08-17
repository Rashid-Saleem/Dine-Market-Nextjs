"use client"
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import { Button } from '../../../components/ui/button';
import Link from 'next/link';
// import { Navbar } from '../Navbar/Navbar';
import Footer from '../../../components/Footer';
// import Confetti from 'react-confetti';

export default function Page() {



  return (
  <div>
   
      
    <div className='border bg-[#F1F1F1] mt-10 flex flex-col items-center mx-20 sm:mx-10   rounded-lg  pt-10 pb-10 '>
    {/* <Confetti height={530} className='ml-20' width={1300} /> */}
     <div > <Image  src={"/ordercomplete.jpg"} alt='image of order completion' width={80} height={100} /></div>
<div className='font-font1  text-center  font-bold pt-3 text-6xl'>Thank you for your order!</div>
<div className='text-center text-2xl font-font1  pt-3'><p> Check your Email Inbox for the receipt</p></div>
<div className='pt-4 pb-8 items-center text-xs md:text-xl  text-center'><p>If you have any question plz Email us at <a href='https://full-stack-ecommerce-clothing-web.vercel.app/successPay' className='text-red-600' >rashidsaleem941@gmail.com</a></p></div>
<div><Button className='sm:pl-8 sm:pr-8 md:pl-20 md:pr-20 mt-5 rounded-md  pt-8 pb-8 text-lg font-semibold '><Link href={{ pathname: '/Male'}}>Continue Shopping</Link></Button></div>
{/* <div><Button onClick={handleaddorder} className='sm:pl-8 sm:pr-8 md:pl-20 md:pr-20 mt-5 rounded-md  pt-8 pb-8 sm:text-sm md:text-lg font-semibold '>Add-To-db</Button></div> */}
{/* <div><Button onClick={getdatafromtable} className='pl-20 pr-20 mt-5 rounded-md  pt-8 pb-8 text-lg font-semibold '>Get Data from table</Button></div> */}
    </div>

        <Footer/>
       
      </div>
  
 )}
