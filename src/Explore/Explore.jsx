import Images from "../assets/Dubai-Travel-Guide-12-Important-Things-to-Know-Burj-Al-Arab-Hotel-1600x1067-1.jpg"
import Images2 from "../assets/India-Taj-Mahal-1.jpg"
import Images3 from "../assets/Miami+Evening+Cruise+1.jpeg"
import Images4 from "../assets/Pyramids-Egypt-552.jpg"
import Images5 from "../assets/tigers-nest-punakha-bhutan.jpg"
import Images6 from "../assets/jesus-christ-the-redeemer-statue-of-rio-brazil-top-travel-lists-126389.jpg"
import Images7 from "../assets/csm_jezael-melgoza-1127048-unsplash_3af6a70a55.jpg"
import { ProducktsData } from "../../public/json/json"
import Marque from "../marquepg/Marque" // Ishlaydigan Marque component

function Explore() {
  const dates = ProducktsData

  return (
    <>
      {/* Header section */}
      <div className="nonel flex justify-around px-1 w-full pt-[350px] h-[997px]">
        <div className="w-[640px] text-start h-[500px]">
          <h1 className="text-5xl text-gray-200">HI user welcome to the travel website</h1>

          <p className="text-3xl text-gray-400 mt-[25px]">
            Why AiroLuxe? Because it perfectly combines elegance, comfort and innovation.
            The site's intuitive navigation, stunning visuals and reliable features make travel
            planning easy and provide every explorer with a luxurious, enjoyable and unforgettable
            experience. AiroLuxe and train services!
          </p>

          <button className="mt-[25px] w-[150px] h-[50px] bg-[#05203c79] rounded-[25px] text-white">
            in detail
          </button>
        </div>

        <div className="w-[640px] h-[500px]"></div>
      </div>

      {/* Top 5 countries */}
      <div>
        <h1 className="text-5xl text-white text-center mt-[75px] mb-[45px]">
          Top 5 countries to travel to in the world
        </h1>

        <div className="grid grid-cols-7 w-[1797px] gap-4 m-auto">
          <img className="w-[250px] h-[220px] rounded-[20px]" src={Images} alt="" />
          <img className="w-[250px] h-[220px] rounded-[20px]" src={Images2} alt="" />
          <img className="w-[250px] h-[220px] rounded-[20px]" src={Images3} alt="" />
          <img className="w-[250px] h-[220px] rounded-[20px]" src={Images4} alt="" />
          <img className="w-[250px] h-[220px] rounded-[20px]" src={Images5} alt="" />
          <img className="w-[250px] h-[220px] rounded-[20px]" src={Images6} alt="" />
          <img className="w-[250px] h-[220px] rounded-[20px]" src={Images7} alt="" />
        </div>
      </div>

      {/* Explore All Destinations */}
      <div className="mt-[80px] text-white">
        <h1 className="text-5xl text-center mb-[40px]">Explore All Destinations</h1>

        <div className="grid grid-cols-3 gap-6 w-[1300px] m-auto">
          {dates.map((item, index) => (
            <div
              key={index}
              className="bg-[#05203C] p-6 rounded-2xl shadow-lg shadow-black/40 hover:scale-105 transition-all duration-300 mb-6"
            >
              <img
                src={item.img}
                alt=""
                className="w-full h-56 object-cover rounded-xl mb-4"
              />
              <h2 className="text-3xl font-bold mb-3">{item.title}</h2>
              <p className="text-gray-300 text-lg">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee section */}
      <Marque />
    </>
  )
}

export default Explore
