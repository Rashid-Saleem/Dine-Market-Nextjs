import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const ProductFeatures = () => {
  return (
    <section className="hidden md:block">
      <div className="relative flex-col md:flex-wrap z-[-5] mx-20 mt-28">
        <div className="flex md:justify-end justify-normal mr-10">
          <div className="flex-wrap text-3xl md:w-1/4 font-extrabold md:-mt-16">
             Exquisite and Genuine Vintage Designer Collection
          </div>
        </div>
        <div className="shadow grid grid-cols-1 sm:grid-cols-3 gap-4 my-5">
          <div className="relative w-full text-center max-w-sm lg:max-w-none">
            <div className="absolute -z-2 font-black space-y-5 text-8xl opacity-10 text-start mx-5 my-3">
                Unique from the Rest
            </div>
            <div className="grid grid-cols-2 gap-4 gap-y-20 mt-5 ml-5">
              <div className="text-start space-y-4 h-48">
                <div className="font-bold">Using Good Quality Materials</div>
                <div>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
              </div>
              <div className="text-start space-y-4 h-48">
                <div className="font-bold">100% Handmade Products</div>
                <div>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
              </div>
              <div className="text-start space-y-4 h-34">
                <div className="font-bold">Modern Fashion Design</div>
                <div>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
              </div>
              <div className="text-start space-y-4 h-34">
                <div className="font-bold">Discount for Bulk Orders</div>
                <div>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
              </div>
            </div>
          </div>
          <div className="w-full text-center max-w-sm md:max-w-none">
            <Image src="/hoodie.png" alt="Featured Product" width={300} height={200} />
          </div>
          <div className="w-full text-center max-w-sm md:max-w-none">
            <div className="text-start mx-10 my-10 w-44">
              This piece is ethically crafted in our small family-owned workshop in Peru with unmatched attention to detail and care. The Natural color is the actual natural color of the fiber, undyed and 100% traceable.
            </div>
            <div className="flex place-items-start mx-10 mb-5">
              
              <Link href={{ pathname: '/Allproducts'}}><button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">Allproducts  </button></Link>
            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;