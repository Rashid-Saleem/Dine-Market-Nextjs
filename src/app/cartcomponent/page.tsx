"use client"
import Image from 'next/image'
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';
import { Button } from '../../../components/ui/button';
import { RiDeleteBinLine } from 'react-icons/ri';
import React, { useState } from 'react';
import { Navbar } from '../Navbar/Navbar';
import Footer from '../../../components/Footer';
import getStripePromise from '../lib/stripe';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../../store/slices/cartSlice';
import { RootState } from '../../store';

const Cart: React.FC = () => {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalPrice } = useSelector((state: RootState) => state.cart);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCheckout = async () => {
    const stripeItems = items.map(item => ({
      name: item.title,
      description: item.description,
      imageUrl: item.imageUrl,
      price: item.price,
      quantity: item.quantity,
    }));

    const stripe = await getStripePromise();
    const response = await fetch("/api/stripe-session/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-cache",
      body: JSON.stringify(stripeItems),
    });

    const data = await response.json();
    if (data.session) {
      stripe?.redirectToCheckout({ sessionId: data.session.id });
    }
  };

  const deletethisitem = (id: string) => {
    dispatch(removeFromCart(id));
    toast.success("Item successfully deleted!");
  };

  const handleIncreaseQuantity = (id: string) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecreaseQuantity = (id: string) => {
    dispatch(decreaseQuantity(id));
  };

  return (
    <div className='mx-3 md:mx-16 lg:mx-16'>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <p className='mx-3 md:mx-20 lg:mx-20 text-2xl font-bold ml-8 md:ml-20 lg:ml-20'>Shopping Cart</p>
      <div className='flex flex-col sm:flex-col md:flex-row lg:flex-row justify-between mx-3 md:mx-16 lg:mx-16'>
        <div>
          {items.length === 0 ? (
            <div className='p-20 text-center text-gray-500'>Your cart is empty.</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className='flex pt-5 mt-16 items-center'>
                <div className='pr-5 pl-1 md:pl-5 lg:pl-5'>
                  <Image src={item.imageUrl} alt={item.title} width={200} height={100} />
                </div>
                <div className='block space-y-4'>
                  <div className='flex space-x-10'>
                    <p className='text-[#512127] text-xl pr-6'>{item.title}</p>
                    <RiDeleteBinLine className='pl-4 cursor-pointer' onClick={() => deletethisitem(item.id)} size={30} />
                    <Toaster />
                  </div>
                  <p className='text-xl text-[#666666]'>{item.description}</p>
                  <p className='text-[#212121] text-xl'>Delivery Estimation</p>
                  <p className='text-[#ffbe0b] text-xl pt-2'> 5 Working Days</p>
                  <div className='flex justify-between space-x-10'>
                    <div>
                      <p className='text-[#212121] text-lg'>${item.price}</p>
                    </div>
                    <div className='flex space-x-2 items-center text-black'>
                      <Button onClick={() => handleDecreaseQuantity(item.id)} className='rounded-full'>-</Button>
                      <p>Quantity: {item.quantity}</p>
                      <Button onClick={() => handleIncreaseQuantity(item.id)} className='rounded-full'>+</Button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className='block w-1/3 space-y-4 pt-20 mt-30 mr-15'>
          <p className='text-[#212121] font-bold text-3xl'>Order Summary</p>
          <div className='flex space-x-5 items-center'>
            <p className='text-[#212121] font-semibold pr-6 text-3xl'>Quantity:</p>
            <p className='pl-8 text-xl font-semibold'>{totalQuantity}</p>
          </div>
          <div className='flex items-center space-x-8'>
            <p className='text-[#212121] font-semibold pr-1 md:pr-6 text-lg md:text-3xl lg:text-3xl'>Sub Total:</p>
            <p className='text-xl font-semibold'>${totalPrice}</p>
          </div>
          <div>
            <Button className='pl-12 pr-12 pt-6 pb-6 text-white bg-[#212121] font-semibold text-2xl' onClick={handleCheckout}>Process To Checkout</Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;



// "use client"
// import Image from 'next/image'
// import Link from 'next/link';
// import toast, { Toaster } from 'react-hot-toast';
// import { Button } from '../../../components/ui/button';
// import { RiDeleteBinLine } from 'react-icons/ri';
// import React, { useState } from 'react';
// import { Navbar } from '../Navbar/Navbar';
// import Footer from '../../../components/Footer';
// import getStripePromise from '../lib/stripe';
// import { useDispatch, useSelector } from 'react-redux';
// // Corrected paths for Redux imports
// import { removeFromCart, increaseQuantity, decreaseQuantity } from '../../store/slices/cartSlice';
// import { RootState } from '../../store';

// const Cart: React.FC = () => {
//   const dispatch = useDispatch();
//   const { items, totalQuantity, totalPrice } = useSelector((state: RootState) => state.cart);
//   // Add state for search query to pass to Navbar
//   const [searchQuery, setSearchQuery] = useState('');

//   const handleCheckout = async () => {
//     const stripeItems = items.map(item => ({
//       name: item.title,
//       description: item.description,
//       imageUrl: item.imageUrl,
//       price: item.price,
//       quantity: item.quantity,
//     }));

//     const stripe = await getStripePromise();
//     const response = await fetch("/api/stripe-session/", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       cache: "no-cache",
//       body: JSON.stringify(stripeItems),
//     });

//     const data = await response.json();
//     if (data.session) {
//       stripe?.redirectToCheckout({ sessionId: data.session.id });
//     }
//   };

//   const deletethisitem = (id: string) => {
//     dispatch(removeFromCart(id));
//     toast.success("Item successfully deleted!");
//   };

//   const handleIncreaseQuantity = (id: string) => {
//     dispatch(increaseQuantity(id));
//   };

//   const handleDecreaseQuantity = (id: string) => {
//     dispatch(decreaseQuantity(id));
//   };

//   return (
//     <div className='mx-3 md:mx-16 lg:mx-16'>
//       {/* Pass the search props to the Navbar */}
//       <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
//       <p className='mx-3 md:mx-20 lg:mx-20 text-2xl font-bold ml-8 md:ml-20 lg:ml-20'>Shopping Cart</p>
//       <div className='flex flex-col sm:flex-col md:flex-row lg:flex-row justify-between mx-3 md:mx-16 lg:mx-16'>
//         <div>
//           {items.length === 0 ? (
//             <div className='p-20 text-center text-gray-500'>Your cart is empty.</div>
//           ) : (
//             items.map((item) => (
//               <div key={item.id} className='flex pt-5 mt-16 items-center'>
//                 <div className='pr-5 pl-1 md:pl-5 lg:pl-5'>
//                   <Image src={item.imageUrl} alt={item.title} width={200} height={100} />
//                 </div>
//                 <div className='block space-y-4'>
//                   <div className='flex space-x-10'>
//                     <p className='text-[#512127] text-xl pr-6'>{item.title}</p>
//                     <RiDeleteBinLine className='pl-4 cursor-pointer' onClick={() => deletethisitem(item.id)} size={30} />
//                     <Toaster />
//                   </div>
//                   <p className='text-xl text-[#666666]'>{item.description}</p>
//                   <p className='text-[#212121] text-xl'>Delivery Estimation</p>
//                   <p className='text-[#ffbe0b] text-xl pt-2'> 5 Working Days</p>
//                   <div className='flex justify-between space-x-10'>
//                     <div>
//                       <p className='text-[#212121] text-lg'>${item.price}</p>
//                     </div>
//                     <div className='flex space-x-2 items-center text-black'>
//                       <Button onClick={() => handleDecreaseQuantity(item.id)} className='rounded-full'>-</Button>
//                       <p>Quantity: {item.quantity}</p>
//                       <Button onClick={() => handleIncreaseQuantity(item.id)} className='rounded-full'>+</Button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//         <div className='block w-1/3 space-y-4 pt-20 mt-30 mr-15'>
//           <p className='text-[#212121] font-bold text-3xl'>Order Summary</p>
//           <div className='flex space-x-5 items-center'>
//             <p className='text-[#212121] font-semibold pr-6 text-3xl'>Quantity:</p>
//             <p className='pl-8 text-xl font-semibold'>{totalQuantity}</p>
//           </div>
//           <div className='flex items-center space-x-8'>
//             <p className='text-[#212121] font-semibold pr-1 md:pr-6 text-lg md:text-3xl lg:text-3xl'>Sub Total:</p>
//             <p className='text-xl font-semibold'>${totalPrice}</p>
//           </div>
//           <div>
//             <Button className='pl-12 pr-12 pt-6 pb-6 text-white bg-[#212121] font-semibold text-2xl' onClick={handleCheckout}>Process To Checkout</Button>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Cart;

