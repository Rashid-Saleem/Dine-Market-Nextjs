"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image'
import Header from '../../../components/Header'
import Promotions from '../../../components/Promotions'
import New_Product from '../../../components/New_Product'
import Footer from '../../../components/Footer'
import { Navbar } from '../Navbar/Navbar'
import Newsletter from '../../../components/Newsletter'
import ProductFeatures from '../../../components/ProductFeatures'
import { client } from '../lib/sanityClient';
import Link from 'next/link';
interface Iproduct {
  _id: number;
  image: string;
  title: string;
  gender: string;
  Description: string;
  price: number;
}

// Function to fetch all products from Sanity
const getAllProducts = async (): Promise<Iproduct[]> => {
  const res = await client.fetch('*[_type == "product"]{_id,title, Description, price, image }');
  return res;
};

const HomePage = () => {
  const [data, setData] = useState<Iproduct[]>([]);
  const [filteredData, setFilteredData] = useState<Iproduct[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Fetch all products on initial load
  useEffect(() => {
    const fetchData = async () => {
      const res = await getAllProducts();
      setData(res);
      setFilteredData(res);
    };
    fetchData();
  }, []);

  // Filter products whenever the searchQuery or initial data changes
  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = data.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(data);
    }
  }, [searchQuery, data]);

  return (
    <>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {searchQuery.length > 0 ? (
        // Display filtered products when there is a search query
        <div className="grid mx-12 md:grid-cols-4 lg:grid-cols-4 space-y-5 mt-10">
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
      ) : (
        // Render the default home page content when no search query is active
        <>
          <Header />
          <Promotions />
          <New_Product />
          <Newsletter />
          <ProductFeatures />
        </>
      )}
      <Footer />
    </>
  );
};
export default HomePage;






// import Image from 'next/image'

// import Header from '../../../components/Header'
// import Promotions from '../../../components/Promotions'
// import New_Product from '../../../components/New_Product'
// import Footer from '../../../components/Footer'
// import { Navbar } from '../Navbar/Navbar'
// import Newsletter from '../../../components/Newsletter'
// import ProductFeatures from '../../../components/ProductFeatures'



// export default async  function Home() {


//   return (

// <>

//     <Navbar/>
//   <Header/> 
//   <Promotions/>


// <New_Product/>
// <Newsletter/>
// <ProductFeatures/>
//     <Footer/>
// </>

    
      
//   )
// }
