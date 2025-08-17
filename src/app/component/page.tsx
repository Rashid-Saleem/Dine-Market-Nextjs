"use client"
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { FiShoppingCart } from 'react-icons/fi'
import { Button } from '../../../components/ui/button'
import { client } from '@/app/lib/sanityClient';
import { urlForImage } from '../../../sanity/lib/image';
import Link from 'next/link'
import Footer from '../../../components/Footer';
import { Navbar } from '../Navbar/Navbar'
import toast, { Toaster } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
// import { addToCart } from '../../../store/slices/cartSlice';
import { addToCart } from '../../store/slices/cartSlice'; // Corrected path
import { useSearchParams } from 'next/navigation' // Added useSearchParams hook

const Data = async (id: any) => {
  const res = await client.fetch(`*[_type == "product" && _id == $id]`, { id });
  return res;
};

interface Iproduct {
  _id: string; // Changed to string to match common IDs from sanity
  image: string;
  image2: string;
  image3: string;
  title: string;
  Description: string;
  price: number;
  product_detail: string;
  product_care: string;
  product_care2: string;
  product_care3: string;
}

const Buy_product: React.FC<any> = ({}) => {
  const [data, setData] = useState<Iproduct[]>([]);
  const [number, setnumber] = React.useState(1);
  const searchParams = useSearchParams(); // Use the hook for search params
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState(''); // Added state for search query

  const increase = () => {
    setnumber(number + 1);
  };

  const decrease = () => {
    if (number > 1) {
      setnumber(number - 1);
    } else {
      setnumber(1);
    }
  };

  const handleAddToCart = () => {
    if (!data.length) {
      toast.error("Product data not loaded.");
      return;
    }
    const productData = data[0];
    const itemToAdd = {
      id: productData._id,
      title: productData.title,
      description: productData.Description,
      price: productData.price * number,
      imageUrl: productData.image,
      quantity: number,
    };
    dispatch(addToCart(itemToAdd));
    toast.success("Item added to cart successfully!");
  };

  useEffect(() => {
    const fetchData = async () => {
      const id = searchParams.get('id'); // Get 'id' from the URL
      const res = await Data(id);
      setData(res);
    };
    fetchData();
  }, [searchParams]); // Depend on searchParams to re-fetch if URL changes

  return (
    <div>
      {/* Pass the search props to the Navbar */}
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className=' pt-10 mx-12 space-y-20 my-5 '>
        {data.map((item) => (
          <React.Fragment key={item._id}>
            <div className='flex flex-col md:flex-row lg:flex-row justify-between mx-0 md:mx-20 lg:mx-20 gap-x-10 pb-20'>
              <div className='w-1/10 md:w-2/10 space-y-2 '>
                <Image src={item.image} alt="images from sanity" width={80} height={80} />
                <Image src={item.image2} alt="images from sanity" width={80} height={80} />
                <Image src={item.image3} alt="images from sanity" width={80} height={80} />
              </div>
              <div className='w-2/10 md:w-5/10 pl-5 pr-5 max-h-20'>
                <Image src={item.image} alt="images from sanity" width={750} height={100} />
              </div>
              <div className='w-1/10 md:w-3/10 block space-y-3 pt-10 ml-0'>
                <div className='font-bold'>{item.title}</div>
                <div>{item.Description}</div>
                <div className='space-y-3'>
                  <h3 className='font-bold sm:text-xs'>Select Size</h3>
                  <div className='flex'>
                    <Button className='rounded-full text-xs'>XS</Button>
                    <Button className='rounded-full '>S</Button>
                    <Button className='rounded-full '>M</Button>
                    <Button className='rounded-full'>L</Button>
                    <Button className='rounded-full'>XL</Button>
                  </div>
                </div>
                <div className='flex space-x-4 items-center'>
                  <div className='pr-5 font-bold'><h2>Quantity</h2></div>
                  <div className='flex items-center space-x-8 text-black'>
                    <Button onClick={increase} className='rounded-full'>+</Button>
                    <p>{number}</p>
                    <Button onClick={decrease} className='rounded-full'>-</Button>
                  </div>
                </div>
                <div className='flex space-x-8 items-center'>
                  <Link href={{ pathname: '/cartcomponent' }}>
                    <Button onClick={handleAddToCart} className='text-white bg-[#212121] space-x-2 text-sm pt-8 pr-4 pl-4 pb-8 flex'>
                      <FiShoppingCart size={20} />
                      <p>Add to Cart</p>
                    </Button>
                  </Link>
                  <p className='font-bold text-4xl'>${item.price * number}</p>
                </div>
              </div>
            </div>
            <div className='block space-y-8 pt-20'>
              <h2 className='font-bold'>Product Information</h2>
              <hr />
              <div className='flex space-x-10'>
                <h2 className='w-1/4 text-[#666666] font-bold'>Product Details</h2>
                <p className='w-3/4 pl-5'>{item.product_detail}</p>
              </div>
              <div className='flex space-x-10 pt-10'>
                <h3 className='w-1/4 text-[#666666] font-bold'>Product Care</h3>
                <ul className='w-3/4 font-semibold'>
                  <li>{item.product_care}</li>
                  <li>{item.product_care2}</li>
                  <li>{item.product_care3}</li>
                </ul>
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
      <Toaster />
      <Footer/>
    </div>
  )
}

export default Buy_product;




// "use client"
// import Image from 'next/image'
// import React, { useEffect, useState } from 'react'
// import { FiShoppingCart } from 'react-icons/fi'
// import { Button } from '../../../components/ui/button'
// import { client } from '@/app/lib/sanityClient';
// import { urlForImage } from '../../../sanity/lib/image';
// import Link from 'next/link'
// import Footer from '../../../components/Footer';
// import { Navbar } from '../Navbar/Navbar'
// import toast, { Toaster } from 'react-hot-toast';
// import { useDispatch } from 'react-redux';
// // import { addToCart } from '../../../store/slices/cartSlice';
// import { addToCart } from '../../store/slices/cartSlice'; // Corrected path
// const Data = async (id: any) => {
//   const res = await client.fetch(`*[_type == "product" && _id == $id]`, { id });
//   return res;
// };

// interface Iproduct {
//   _id: string; // Changed to string to match common IDs from sanity
//   image: string;
//   image2: string;
//   image3: string;
//   title: string;
//   Description: string;
//   price: number;
//   product_detail: string;
//   product_care: string;
//   product_care2: string;
//   product_care3: string;
// }

// const Buy_product: React.FC<any> = ({}) => {
//   const [data, setData] = useState<Iproduct[]>([]);
//   const [number, setnumber] = React.useState(1);
//   const [pId, setPID] = React.useState<any>();
//   const dispatch = useDispatch();

//   const increase = () => {
//     setnumber(number + 1);
//   };

//   const decrease = () => {
//     if (number > 1) {
//       setnumber(number - 1);
//     } else {
//       setnumber(1);
//     }
//   };

//   const handleAddToCart = () => {
//     if (!data.length) {
//       toast.error("Product data not loaded.");
//       return;
//     }
//     const productData = data[0];
//     const itemToAdd = {
//       id: productData._id,
//       title: productData.title,
//       description: productData.Description,
//       price: productData.price * number,
//       imageUrl: productData.image,
//       quantity: number,
//     };
//     dispatch(addToCart(itemToAdd));
//     toast.success("Item added to cart successfully!");
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       const searchParams = new URLSearchParams(window.location.search);
//       const id = searchParams.get('id');
//       setPID(id);
//       const res = await Data(id);
//       setData(res);
//     };
//     fetchData();
//   }, []);

//   return (
//     <div>
//       <Navbar/>
//       <div className=' pt-10 mx-12 space-y-20 my-5 '>
//         {data.map((item) => (
//           <React.Fragment key={item._id}>
//             <div className='flex flex-col md:flex-row lg:flex-row justify-between mx-0 md:mx-20 lg:mx-20 gap-x-10 pb-20'>
//               <div className='w-1/10 md:w-2/10 space-y-2 '>
//                 <Image src={item.image} alt="images from sanity" width={80} height={80} />
//                 <Image src={item.image2} alt="images from sanity" width={80} height={80} />
//                 <Image src={item.image3} alt="images from sanity" width={80} height={80} />
//               </div>
//               <div className='w-2/10 md:w-5/10 pl-5 pr-5 max-h-20'>
//                 <Image src={item.image} alt="images from sanity" width={750} height={100} />
//               </div>
//               <div className='w-1/10 md:w-3/10 block space-y-3 pt-10 ml-0'>
//                 <div className='font-bold'>{item.title}</div>
//                 <div>{item.Description}</div>
//                 <div className='space-y-3'>
//                   <h3 className='font-bold sm:text-xs'>Select Size</h3>
//                   <div className='flex'>
//                     <Button className='rounded-full text-xs'>XS</Button>
//                     <Button className='rounded-full '>S</Button>
//                     <Button className='rounded-full '>M</Button>
//                     <Button className='rounded-full'>L</Button>
//                     <Button className='rounded-full'>XL</Button>
//                   </div>
//                 </div>
//                 <div className='flex space-x-4 items-center'>
//                   <div className='pr-5 font-bold'><h2>Quantity</h2></div>
//                   <div className='flex items-center space-x-8 text-black'>
//                     <Button onClick={increase} className='rounded-full'>+</Button>
//                     <p>{number}</p>
//                     <Button onClick={decrease} className='rounded-full'>-</Button>
//                   </div>
//                 </div>
//                 <div className='flex space-x-8 items-center'>
//                   <Link href={{ pathname: '/cartcomponent' }}>
//                     <Button onClick={handleAddToCart} className='text-white bg-[#212121] space-x-2 text-sm pt-8 pr-4 pl-4 pb-8 flex'>
//                       <FiShoppingCart size={20} />
//                       <p>Add to Cart</p>
//                     </Button>
//                   </Link>
//                   <p className='font-bold text-4xl'>${item.price * number}</p>
//                 </div>
//               </div>
//             </div>
//             <div className='block space-y-8 pt-20'>
//               <h2 className='font-bold'>Product Information</h2>
//               <hr />
//               <div className='flex space-x-10'>
//                 <h2 className='w-1/4 text-[#666666] font-bold'>Product Details</h2>
//                 <p className='w-3/4 pl-5'>{item.product_detail}</p>
//               </div>
//               <div className='flex space-x-10 pt-10'>
//                 <h3 className='w-1/4 text-[#666666] font-bold'>Product Care</h3>
//                 <ul className='w-3/4 font-semibold'>
//                   <li>{item.product_care}</li>
//                   <li>{item.product_care2}</li>
//                   <li>{item.product_care3}</li>
//                 </ul>
//               </div>
//             </div>
//           </React.Fragment>
//         ))}
//       </div>
//       <Toaster />
//       <Footer/>
//     </div>
//   )
// }

// export default Buy_product;



