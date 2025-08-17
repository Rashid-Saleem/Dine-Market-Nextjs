"use client"
import Image from 'next/image'
import Link from 'next/link';
import { Button } from './ui/button';
import React, { useEffect, useState } from 'react'
import { client } from '@/app/lib/sanityClient';
// import { Image as Iimage } from 'sanity';
// import { urlForImage } from '../sanity/lib/image';
import { product } from '../sanity/product';

const getData = async (): Promise<Iproduct[]> => {
  const res = await client.fetch('*[[title] match ["new*"]]{ _id,title, Description, price, image }');
  // const res = await client.fetch('*[_type=='product' && title == 'Brushed Raglan Sweatshirt' && title == 'Muscle Tank' && title == 'Imperial Alpaca Hoodie' ]{title,} ');
  return res;
};

interface Iproduct {
  _id:number;
  image: string;
  title: string;
  Description: string;
  price: number;
}

const New_Product : React.FC = () => {
    const [data, setData] = useState<Iproduct[]>([]);
  
    useEffect(() => {
                      const fetchData = async () => {
                      const res = await getData();
                      setData(res);
                                                    };
                      fetchData(); }, []);
  
    return (


        <>
        <p className='text-xl sm:text-lg md:text-3xl lg:text-3xl font-semibold text-red-500 text-center '>Products</p>
        <h3 className='text-center text-blue-600 font-semibold sm:text-xl md:text-4xl lg:text-4xl mb-5 pb-10 font-font1 pt-3  '>Check What We Have</h3>


      {/* <div className="grid  grid-cols-[auto,auto,auto] lg:grid-cols-[auto,auto,auto] space-x-10  mx-20 sm:mx-10 md:mx-20  pl-10 items-center justify-center sm:grid-cols-1 md:grid-cols-2 "> */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-x-10 mx-20 sm:mx-10 md:mx-20 pl-10 items-center justify-center">
        {data.map((item) => (
          <div key={item.title} className="block items-center  hover:translate-x-3">
             {/* <Link href={{ pathname: '/component', query: { id: item._id} }}><Image className='max-h-30' src={urlForImage(item.image).url()} alt="images from sanity" width={420} height={80} /></Link> */}
             <Link href={{ pathname: '/component', query: { id: item._id} }}><Image className='max-h-30' src={item.image} alt="images from sanity" width={420} height={80} /></Link>
             
             <Link href={{ pathname: '/component', query: { id: item._id} }}><h3 className="font-sans font-semibold flex items-center justify-start text-[#212121] text-lg">
              {item.title}
            </h3></Link>
            <Link href={{ pathname: '/component', query: { id: item._id} }}> <p className="text-[#888888] text-lg flex items-center justify-start">{item.Description}</p></Link>
            <Link href={{ pathname: '/component', query: { id: item._id} }}><h3 className="font-sans font-semibold text-[#212121] items-center flex justify-start text-xl">
              ${item.price}
            </h3></Link>
            {/* <Link href={{ pathname: '/component', query: { id: item._id} }}><Button>add to cart</Button></Link> */}
          </div>
        ))}
      </div>
      </>
    );
  };

  export default  New_Product;


















