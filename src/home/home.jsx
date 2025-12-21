import Sac from '../assets/Miami+Evening+Cruise+1.jpeg'
import Images from '../assets/7746c81c-city-14713-163f5192361.jpg'
import Images1 from '../assets/tigers-nest-punakha-bhutan.jpg'
import Images2 from '../assets/csm_jezael-melgoza-1127048-unsplash_3af6a70a55.jpg'
import Images3 from '../assets/noord-amerika-canada-riksja-travel.jpg'
import Images4 from '../assets/jesus-christ-the-redeemer-statue-of-rio-brazil-top-travel-lists-126389.jpg'
import Images5 from '../assets/India-Taj-Mahal-1.jpg'
import Images6 from '../assets/umrah-cateogy-900x600.jpg'
import Images7 from '../assets/Pyramids-Egypt-552.jpg'
import Images8 from '../assets/Dubai-Travel-Guide-12-Important-Things-to-Know-Burj-Al-Arab-Hotel-1600x1067-1.jpg'
import AOS from 'aos';
import "aos/dist/aos.css";
import Marquee from "react-fast-marquee";
import { useEffect } from 'react'
import Images9 from '../assets/rector.jpg'

const marqueeImages = [
  Sac,
  Images,
  Images1,
  Images2,
  Images3,
  Images4,
  Images5,
  Images6,
  Images7,
  Images8
];

export default function Home() {

  useEffect(() => {
    AOS.init({
      duration: 500, 

    });
  }, []);


  return (
    <div className='w-full'>

      <div className="nonem flex flex-col md:flex-row justify-around w-full pt-[200px] md:pt-[350px] h-auto md:h-[997px] px-4">
        <div className="w-full md:w-[640px] text-center md:text-start h-auto md:h-[500px] mb-8 md:mb-0">
          <h1 className="text-3xl md:text-5xl text-gray-300">welcome to the travel website</h1>
          <p className="text-xl md:text-3xl text-gray-400 mt-5 md:mt-[25px]">
            This website provides you with all the conveniences for travel and through <br />
            us you can buy tickets from any airport to <br /> any airport and we even have car travel <br />
            and train services!
          </p>
          <button className="mt-5 md:mt-[25px] w-[150px] h-[50px] bg-[#05203c79] rounded-[25px] text-white">in detail</button>
        </div>

        <div className="w-full md:w-[640px] h-[500px]">

        </div>
      </div>

      <h1 className="mb-14 mt-14 text-center text-2xl sm:text-3xl md:text-4xl text-gray-200">
        You can access these travel destinations through our website.
      </h1>
      <div className="p-6  min-h-screen">
        <div className="m-auto grid max-w-[1597px] grid-cols-12 gap-4 auto-rows-[200px]">

          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer col-span-6 row-span-2 bg-gray-800 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer2 col-span-3 row-span-1 bg-gray-700 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer3 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer4 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer5 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer6 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer7 col-span-6 row-span-2 bg-gray-600 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer8 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer9 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4">  </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer10 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer12 col-span-6 row-span-2 bg-gray-600 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer13 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer14 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer15 col-span-6 row-span-2 bg-gray-600 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer16 col-span-6 row-span-2 bg-gray-600 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer17 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4"> </div>
          <div data-aos="fade-right"
            data-aos-duration='4000'
            data-aos-offset="300"
            data-aos-easing="ease-in-sine" className=" activer18 col-span-3 row-span-1 bg-gray-600 rounded-lg p-4">
          </div>




        </div>
      </div>

      <div className="mt-[50px] md:mt-[70px] px-4">




      </div>
      <div className="flex flex-col md:flex-row items-center bg-[#05203C] p-8 rounded-xl shadow-xl max-w-5xl mx-auto gap-8 hover:shadow-2xl transition-shadow duration-300">

             
        <div className="w-full md:w-1/3 overflow-hidden rounded-xl border-4 border-blue-500 shadow-lg">
          <img
            src={Images9}
            alt="Company Leader"
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="w-full md:w-2/3 text-left">
          <h1 className="text-3xl font-extrabold text-gray-200 mb-4">director of our company</h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            A visionary leader with unwavering dedication and a remarkable ability to inspire everyone around them.
            Their innovative thinking and strategic mindset drive the company forward, fostering a culture of excellence,
            creativity, and collaboration. Under their guidance, the team achieves outstanding results and continuously
            strives for growth and success. Their leadership is a perfect blend of wisdom, passion, and determination,
            making them a true inspiration for the entire organization.
          </p>
          <a href="https://uic.group/">
            <p className=' p-[5px] mt-3 bg-blue-500 w-[30%] text-center rounded-2xl text-[#ffffff]'>Kompaniyamiz haqida</p>
          </a>
        </div>

      </div>


      <Marquee pauseOnHover speed={15} gradient gradientColor={[5, 32, 60]} className="mt-10 md:mt-20">
        <div className='flex gap-2 sm:gap-3'>
          {Array(30).fill(null).map(() =>
            marqueeImages.map((img) => (
              <div key={crypto.randomUUID()} className='w-[100px] sm:w-[120px] md:w-[150px] h-[100px] sm:h-[120px] md:h-[150px] rounded-lg overflow-hidden'>
                <img
                  src={img}
                  alt=""
                  className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300 ease-in-out'
                />
              </div>
            ))
          )}
        </div>
      </Marquee>

      <Marquee pauseOnHover speed={15} direction='right' gradient gradientColor={[5, 32, 60]} className="mt-5 md:mt-5 gap-2 sm:gap-3">
        <div className='flex gap-2 sm:gap-3'>
          {Array(30).fill(null).map(() =>
            marqueeImages.map((img) => (
              <div key={crypto.randomUUID()} className='w-[100px] sm:w-[120px] md:w-[150px] h-[100px] sm:h-[120px] md:h-[150px] rounded-lg overflow-hidden'>
                <img
                  src={img}
                  alt=""
                  className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300 ease-in-out'
                />
              </div>
            ))
          )}
        </div>
      </Marquee>


    </div>
  );
}
