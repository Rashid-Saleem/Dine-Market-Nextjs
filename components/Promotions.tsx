import React from 'react';
import Image from 'next/image';

const Promotions = () => {
  const promotions = [
    {
      title: 'Free Shipping',
      description: 'Get free shipping on orders over $50.',
      icon: '🚚',
      image: '/new collection 1.jpg',
    },
    {
      title: '10% Off',
      description: 'Enjoy 10% off on all summer collection items.',
      icon: '💸',
      image: '/new collection 2.jpg',
    },
    {
      title: 'Limited Time Sale',
      description: 'Shop now and save up to 50% off select items.',
      icon: '🎉',
      image: '/new collection 3.jpg',
    },
  ];

  return (
    <section className="bg-white py-8 px-4 sm:px-8 lg:px-16 gap-4">
      <div className="text-center">
        <h1 className="text-4xl font-semibold text-red-500">Promotions</h1>
        <h1 className="text-xl text-blue-600">Our Promotions Events</h1>
      </div>
      <div className="max-w-6xl mx-auto mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {promotions.map((promotion, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-6 flex flex-col items-center"
            >
              <div className="text-3xl mb-4">
              <Image
              src={promotion.image}
              alt=""
              width={250}
              height={200}
              className=
                "h-auto w-auto object-cover transition-all hover:scale-105"
            />
              </div>
              <h3 className="text-2xl text-red-600 font-semibold mb-2">{promotion.title}</h3>
              <p className="text-gray-600 text-center font-semibold">{promotion.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;













// import React from 'react'
// import Image from 'next/image'
// export default function Promotions() {
//   return (
//     <div className=' '>

//         <p className='text-center font-sans pt-6 text-2xl text-[#5766F5]'>Promotions</p>
//         <h1 className='text-center text-[#212121] pt-2 pb-6 font-bold text-3xl'>Our Promotions Events</h1>

//         <div className='grid sm:grid-cols-1 md:grid-cols-4 gap-4'>
//             {/* First column */}
//             <div className='sm:col-span-4 md:col-span-4 lg:col-span-2 h-full space-y-5'>
//             {/* card1 */}
//             <div className='bg-[#D6D6D8] flex px-4 space-x-7 items-center '>
//                 <div className='block'>
//                 <h1 className='font-bold text-4xl text-left text-gray-950'>GET UP TO 60%</h1>
//                 <p className='text-left font-sans text-[#3D2632] text-lg'>For the summer season</p>
//                 </div>
//                 <div className='justify-items-end'>
//                 <Image src={"/imgblack below header.webp"} alt='image in below header of website' width={200} height={200} />
//                 </div>
//             </div>

//             {/* card2 */}
//             <div className='block px-4 items-center justify-center bg-[#212121]'>
//                 <h3 className='font-semibold text-3xl text-center text-white pt-7'>GET 30% Off</h3>
//                 <p className='pt-3 font-lg text-center text-white font-serif'>USE PROMO CODE</p>
//                 <button className='bg-[#474747] text-xl font-mono ml-40 mb-7 mx-20 rounded-lg text-white pt-3 pb-3 pl-20 pr-20 font-semibold'>DINE WEEKEND SALE</button>
//             </div>
//             </div>

//             {/* Second column */}
//             <div className='col-span-4 md:col-span-2 lg:col-span-1 h-full'>
//             <div className='block pt-4 bg-[#EFE1C7] h-full'>
//                 <p className='font-[#4A93B4] mx-6 pl-20'>Flex Sweat Shirt</p>
//                 <div className='flex items-center space-x-4  mx-6 pl-20'>
//                 <p className='line-through'>$100.00</p>
//                 <h3 className='font-bold text-lg'>$75.00</h3>
//                 </div>
//                 <div className=' mx-6 pl-20'>
//                 <Image src={"/black shirt promotions.webp"} alt='image of black shirt in promotions of website' width={150} height={200} />
//                 </div>
//             </div>
//             </div>

//             {/* Third column */}
//             <div className='col-span-4 md:col-span-2 lg:col-span-1 h-full'>
//             <div className='block pt-4 justify-center bg-[#D7D7D9] h-full items-center'>
//                 <p className='font-[#4A93B4] pl-20 mx-6'>Flex Push Button Bomber</p>
//                 <div className='flex items-center pl-20 space-x-4 mx-6'>
//                 <p className='line-through'>$225.00</p>
//                 <h3 className='font-bold text-lg'>$190.00</h3>
//                 </div>
//                 <div className='mx-6 pl-20'>
//                 <Image src={"/gray boy promotion.webp"} alt='image of gray shirt boy in promotions of website' width={150} height={200} />
//                 </div>
//             </div>
//             </div>
//         </div>
//     </div>
//   )
// }
