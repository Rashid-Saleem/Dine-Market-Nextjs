"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image'
import { client } from '@/app/lib/sanityClient';
// import { Image as Iimage } from 'sanity';
// import { urlForImage } from '../../../sanity/lib/image';


import router, { Router } from 'next/router';
import { Button } from '../../../components/ui/button';
import Link from 'next/link';

import Footer from '../../../components/Footer';
import { CheckNav } from '../../../components/CheckNav';
import { Navbar } from '../Navbar/Navbar';

 const getData = async (): Promise<Iproduct[]> => {
  const res = await client.fetch('*[_type == "product" && gender=="Male"]{_id,title, Description, price, image }');
  return res;
};

interface Iproduct {

  _id:number;
  image: string;
  title: string;
  gender:string;
  Description: string;
  price: number;
}

const Male: React.FC = () => {
  const [data, setData] = useState<Iproduct[]>([]);
  const [filteredData, setFilteredData] = useState<Iproduct[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');


  useEffect(() => {
                    const fetchData = async () => {
                    const res = await getData();
                   setData(res);
                   setFilteredData(res);
                                                  };
                    fetchData(); }, []);

     // Filter products whenever the searchQuery or initial data changes
     useEffect(() => {
       if (searchQuery.length > 0) {
         const filtered = data.filter(item =>
           item.title.toLowerCase().includes(searchQuery.toLowerCase())
         );
         setFilteredData(filtered);
       } else {
         // If the search query is empty, show all products
         setFilteredData(data);
       }
     }, [searchQuery, data]);
             
  return (
    <div>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="grid mx-12 md:grid-cols-4 lg:grid-cols-4 space-y-5">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div key={item.title} className="block items-center">
              <Link href={{ pathname: '/component', query: { id: item._id } }}>
                <Image className='max-h-56' src={item.image} alt="images from sanity" width={230} height={220} />
              </Link>
              <Link href={{ pathname: '/component', query: { id: item._id } }}>
                <h3 className="font-sans font-semibold flex items-center justify-start text-[#212121] text-lg">
                  {item.title}
                </h3>
              </Link>
              <Link href={{ pathname: '/component', query: { id: item._id } }}>
                <p className="text-[#888888] text-lg flex items-center justify-start">{item.Description}</p>
              </Link>
              <Link href={{ pathname: '/component', query: { id: item._id } }}>
                <h3 className="font-sans font-semibold text-[#212121] items-center flex justify-start text-xl">
                  ${item.price}
                </h3>
              </Link>
            </div>
          ))
        ) : (
          <div className="text-center w-full text-gray-500 col-span-4 mt-20">
            No products found matching your search.
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};
export default Male;
