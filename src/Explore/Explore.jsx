import { useState } from "react";
import Images from "../assets/Dubai-Travel-Guide-12-Important-Things-to-Know-Burj-Al-Arab-Hotel-1600x1067-1.jpg";
import Images2 from "../assets/India-Taj-Mahal-1.jpg";
import Images3 from "../assets/Miami+Evening+Cruise+1.jpeg";
import Images4 from "../assets/Pyramids-Egypt-552.jpg";
import Images5 from "../assets/tigers-nest-punakha-bhutan.jpg";
import Images6 from "../assets/jesus-christ-the-redeemer-statue-of-rio-brazil-top-travel-lists-126389.jpg";
import Images7 from "../assets/csm_jezael-melgoza-1127048-unsplash_3af6a70a55.jpg";
import { ProducktsData } from "../../public/json/json";
import Marque from "../marquepg/Marque";
import { Link } from "react-router-dom";

function Explore() {
  const [darkMode, setDarkMode] = useState(true); 
  const dates = ProducktsData;

  const bgMain = darkMode ? "bg-[#0D2242] text-white" : "bg-white text-black";
  const cardBg = darkMode ? "bg-[#05203C]" : "bg-gray-100";
  const cardText = darkMode ? "text-white" : "text-black";
  const smallText = darkMode ? "text-gray-300" : "text-gray-700";
  const btnBg = darkMode ? "bg-[#0073ff] text-white" : "bg-blue-400 text-black";
  const btnHover = darkMode ? "hover:bg-[#2786fa]" : "hover:bg-blue-500";

  return (
    <div className={`${bgMain} transition-colors duration-300`}>


      <div className="fixed bottom-10 top-[670px] right-7 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300 ${darkMode ? "bg-blue-900 text-white" : "bg-gray-200 text-black"
            }`}
        >
          {darkMode ? <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-8 h-8" fill="white">
            <path d="M303.3 112.7C196.2 121.2 112 210.8 112 320C112 434.9 205.1 528 320 528C353.3 528 384.7 520.2 412.6 506.3C309.2 482.9 232 390.5 232 280C232 214.2 259.4 154.9 303.3 112.7zM64 320C64 178.6 178.6 64 320 64C339.4 64 358.4 66.2 376.7 70.3C386.6 72.5 394 80.8 395.2 90.8C396.4 100.8 391.2 110.6 382.1 115.2C321.5 145.4 280 207.9 280 280C280 381.6 362.4 464 464 464C469 464 473.9 463.8 478.8 463.4C488.9 462.6 498.4 468.2 502.6 477.5C506.8 486.8 504.6 497.6 497.3 504.6C451.3 548.8 388.8 576 320 576C178.6 576 64 461.4 64 320z" />
          </svg> : <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-8 h-8" fill="black">
            <path d="M210.2 53.9C217.6 50.8 226 51.7 232.7 56.1L320.5 114.3L408.3 56.1C415 51.7 423.4 50.9 430.8 53.9C438.2 56.9 443.4 63.5 445 71.3L465.9 174.5L569.1 195.4C576.9 197 583.5 202.4 586.5 209.7C589.5 217 588.7 225.5 584.3 232.2L526.1 320L584.3 407.8C588.7 414.5 589.5 422.9 586.5 430.3C583.5 437.7 576.9 443.1 569.1 444.6L465.8 465.4L445 568.7C443.4 576.5 438 583.1 430.7 586.1C423.4 589.1 414.9 588.3 408.2 583.9L320.4 525.7L232.6 583.9C225.9 588.3 217.5 589.1 210.1 586.1C202.7 583.1 197.3 576.5 195.8 568.7L175 465.4L71.7 444.5C63.9 442.9 57.3 437.5 54.3 430.2C51.3 422.9 52.1 414.4 56.5 407.7L114.7 320L56.5 232.2C52.1 225.5 51.3 217.1 54.3 209.7C57.3 202.3 63.9 196.9 71.7 195.4L175 174.6L195.9 71.3C197.5 63.5 202.9 56.9 210.2 53.9zM239.6 320C239.6 275.6 275.6 239.6 320 239.6C364.4 239.6 400.4 275.6 400.4 320C400.4 364.4 364.4 400.4 320 400.4C275.6 400.4 239.6 364.4 239.6 320zM448.4 320C448.4 249.1 390.9 191.6 320 191.6C249.1 191.6 191.6 249.1 191.6 320C191.6 390.9 249.1 448.4 320 448.4C390.9 448.4 448.4 390.9 448.4 320z" />
          </svg>}
        </button>
      </div>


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


      <div className="mt-[80px]">
        <h1 className="text-5xl text-center mb-[40px]">Explore All Destinations</h1>

        <div className="grid grid-cols-3 gap-6 w-[1300px] m-auto">
          {dates.map((item, index) => (
            <Link
              to={`/Explore/${item.id}`}
              key={index}
              className={`overflow-hidden p-6 rounded-2xl shadow-lg shadow-black/40 hover:scale-105 transition-all duration-300 mb-6 ${cardBg}`}
            >
              <div className="w-[90%] m-auto relative">
                <img
                  src={item.img}
                  alt=""
                  id="nime"
                  className="w-full h-56 object-cover rounded-xl mb-4"
                />
                <p className="absolute top-3 right-3 px-3 py-1 bg-[#262626] text-white rounded-xl">
                  {item.country}
                </p>
              </div>

              <h2 className={`text-3xl font-bold mb-3 ${cardText}`}>{item.title}</h2>
              <p className={`text-lg line-clamp-1 ${smallText}`}>
                {item.description}
              </p>

              <button className={`transition-all px-[15px] w-full rounded-3xl text-center m-auto mt-3 ${btnBg} ${btnHover}`}>
                into the card...
              </button>
            </Link>
          ))}
        </div>
      </div>

      <Marque />
    </div>
  );
}

export default Explore;
