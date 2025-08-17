import Image from 'next/image';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="bg-white py-10 mx-14 flex justify-center items-center">
      <div className="container mx-auto px-12">
        <div className="flex flex-col gap-10 lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 text-left">
            <h1 className="text-4xl lg:text-6xl text-black font-bold mb-6">
              Discover the Latest 
              <span className="text-red-500"> Fashion</span> <span className="text-gray-700">Trends</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-700 mb-8">
              Shop our wide range of stylish clothing and accessories.
            </p>
            <Link
              href="/Allproducts"
              className="bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-full text-lg transition-all duration-300 inline-block"
            >
              Shop Now
            </Link>
          </div>
          <div className="lg:w-1/2 mt-10 lg:mt-0 hidden lg:block">
  <div className="relative h-96 lg:h-auto w-full">
    <Image
      src="/home_model.webp"
      alt="Hero Image"
      className="rounded-lg shadow transition duration-300 ease-in-out hover:opacity-75 hover:shadow-lg"
      width={400}
      height={50}
    />
  </div>
</div>


        </div>
      </div>
    </section>
  );
};

export default HeroSection;
