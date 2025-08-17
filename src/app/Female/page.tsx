"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image'
import { client } from '@/app/lib/sanityClient';
import { urlForImage } from '../../../sanity/lib/image';
import Link from 'next/link';
import { Navbar } from '../Navbar/Navbar';
import Footer from '../../../components/Footer';

// Define the product interface
interface Iproduct {
  _id: number;
  image: string;
  title: string;
  gender: string;
  Description: string;
  price: number;
}

// Data fetching function
const getData = async (): Promise<Iproduct[]> => {
  const res = await client.fetch('*[_type == "product" && gender=="Female"]{_id,title, Description, price, image }');
  return res;
};

const Female: React.FC = () => {
  const [data, setData] = useState<Iproduct[]>([]);
  const [filteredData, setFilteredData] = useState<Iproduct[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Fetch all products on initial load
  useEffect(() => {
    const fetchData = async () => {
      const res = await getData();
      setData(res);
      setFilteredData(res); // Initialize filteredData with all products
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
export default Female;


// "use client"
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image'
// import { client } from '@/app/lib/sanityClient';
// import { urlForImage } from '../../../sanity/lib/image';


// import router, { Router } from 'next/router';
// import { Button } from '../../../components/ui/button';
// import Link from 'next/link';
// import { Navbar } from '../Navbar/Navbar';
// import Footer from '../../../components/Footer';

//  const getData = async (): Promise<Iproduct[]> => {
//   const res = await client.fetch('*[_type == "product" && gender=="Female"]{_id,title, Description, price, image }');
//   return res;
// };

// interface Iproduct {

//   _id:number;
//   image: string;
//   title: string;
//   gender:string;
//   Description: string;
//   price: number;
// }

// const Female: React.FC = () => {
//   const [data, setData] = useState<Iproduct[]>([]);



//   useEffect(() => {
//                     const fetchData = async () => {
//                     const res = await getData();
//                     setData(res);
//                                                   };
//                     fetchData(); }, []);

   
             

//   return (
//     <div>

//       <Navbar/>
    

//     <div className="grid  mx-12  md:grid-cols-4 lg:grid-cols-4 space-y-5"   >
     
     
//       {data.map((item) => (
            
//         <div key={item.title} className="block items-center ">
          
          
//           {/* <Link href={{ pathname: '/component', query: { id: item._id} }}><Image className='max-h-60 h-60 ' src={urlForImage(item.image).url()} alt="images from sanity" width={230} height={220} /></Link> */}

//           <Link href={{ pathname: '/component', query: { id: item._id} }}><Image className='max-h-56' src={item.image} alt="images from sanity" width={230} height={220} /></Link>
//           {/* <Link href={{ pathname: '/component', query: { id: item._id} }}><Image className='max-h-60 h-60 ' src='http://assets.myntassets.com/assets/images/22120556/2023/2/25/986d6f97-fe9b-487a-9c64-f577e0a32c491677314970316KhushalKwomenEmbroideryKurtaandpalazzowithdupattaset7.jpg' alt="images from sanity" width={230} height={220} /></Link> */}
//           <Link href={{ pathname: '/component', query: { id: item._id} }}><h3 className="font-sans font-semibold flex items-center justify-start text-[#212121] text-lg">
//             {item.title}
//           </h3></Link>
//           <Link href={{ pathname: '/component', query: { id: item._id} }}><p className="text-[#888888] text-lg flex items-center justify-start">{item.Description}</p></Link>
//           <Link href={{ pathname: '/component', query: { id: item._id} }}><h3 className="font-sans font-semibold text-[#212121] items-center flex justify-start text-xl">
//             ${item.price}
//           </h3></Link>
//           {/* <Link href='/component?id={item._id}'   ><button>Add to cart</button></Link> */}
//           {/* <Link href={{ pathname: '/component', query: { id: item._id} }}><Button>Buy</Button></Link> */}
        
//         </div>

//     ))}
     
  
//     </div>
//     <Footer/>
//     </div>
    
//   );
// };
// export default  Female;
