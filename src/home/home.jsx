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

import Footer from '../footer/Footer';
import Marquee from "react-fast-marquee";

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
  return (
    <div className='w-full'>
      {/* Hero Section */}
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
          {/* Desktop image or empty for spacing */}
        </div>
      </div>

      {/* Destinations Section */}
      <div className="mt-[50px] md:mt-[70px] px-4">
        <h1 className="mb-14 text-center text-2xl sm:text-3xl md:text-4xl text-gray-200">
          You can access these travel destinations through our website.
        </h1>

        {/* Card Function */}
        {[
          {
            img: Sac,
            title: "The Miami",
            desc: `Miami is a vibrant city in Florida, famous for its sunny beaches, lively nightlife, 
            and diverse culture. Tourists enjoy beautiful art deco buildings, delicious food, 
            exciting water sports, and warm weather. Miami is perfect for relaxation, 
            entertainment, and unforgettable travel experiences.`,
            link: "https://www.miami.gov/Home"
          },
          {
            img: Images,
            title: "The Moscow",
            desc: `Moscow, Russia’s capital, attracts travelers with its rich history 
            and culture. Explore Red Square, St. Basil’s Cathedral, and the 
            Kremlin. Enjoy museums, theaters, lively markets, and scenic river 
            cruises. The city blends historic charm with modern life, offering 
            vibrant nightlife, delicious cuisine, and beautiful parks.`,
            link: "https://welcome.moscow/"
          },
          {
            img: Images1,
            title: "The Bhutan",
            desc: `Bhutan is a small Himalayan kingdom known for its stunning landscapes, 
            traditional Buddhist culture, and commitment to Gross National Happiness. 
            Famous for monasteries, dzongs, and festivals, it preserves ancient traditions 
            while embracing sustainable tourism.`,
            link: "https://welcome.moscow/"
          },
          {
            img: Images2,
            title: "The Tokio",
            desc: `Tokyo, Japan’s vibrant capital, blends ultra-modern skyscrapers with 
            historic temples. Known for bustling districts like Shibuya and Shinjuku, it 
            offers unique shopping, anime culture, and exquisite cuisine. Cherry blossoms, 
            technology hubs, and lively festivals make Tokyo a dynamic city.`,
            link: "https://www.gotokyo.org/"
          },
        ].map((card, index) => (
          <div key={index} className="mb-14 flex flex-col md:flex-row text-gray-200 gap-4 items-center w-full max-w-[1569px] h-auto md:h-[450px] bg-[rgba(81,80,80,0.5)] rounded-[75px] mx-auto p-4 md:p-0">
            <img src={card.img} alt={card.title} className='w-full md:w-[600px] rounded-t-[75px] md:rounded-s-[75px] h-[250px] md:h-[450px] object-cover' />
            <div className='mt-4 md:mt-0 text-center md:text-start'>
              <h1 className='text-2xl md:text-4xl'>{card.title}</h1>
              <p className='mt-2 md:mt-5 text-lg md:text-2xl text-gray-400 whitespace-pre-line'>
                {card.desc}
              </p>
              <div className='mt-2 md:mt-5'>
                <a className='text-teal-400' href={card.link}>in details</a>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* Marquee Section */}
      <Marquee pauseOnHover speed={15} gradient gradientColor={[5,32,60]} className="mt-10 md:mt-20">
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

      <Marquee pauseOnHover speed={15} direction='right' gradient gradientColor={[5,32,60]} className="mt-5 md:mt-5 gap-2 sm:gap-3">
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
