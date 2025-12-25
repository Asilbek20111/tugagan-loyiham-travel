import { useState } from "react";
import { ProducktsData } from "../../public/json/json";

export default function TravelGuide() {
  const bangkok = ProducktsData.find((i) => i.title === "Bangkok");
  const [darkMode, setDarkMode] = useState(false);


  const bgMain = darkMode ? "bg-[#0D2242] text-[#EAF0FF]" : "bg-[#F4F4F4] text-black";
  const cardBg = darkMode ? "bg-[#102A52]" : "bg-white";
  const cardHover = darkMode ? "hover:bg-[#274d8a]" : "hover:bg-[#e0e0e0]";
  const cardText = darkMode ? "text-white" : "text-black";
  const smallText = darkMode ? "text-[#9FB3D9]" : "text-[#555]";
  const buttonBg = darkMode ? "bg-pink-500 text-white" : "bg-pink-500 text-white";

  return (
    <div className={`transition-colors duration-300 ${bgMain} pt-[70px]`}>
      

      <div
        className="h-[420px] bg-cover bg-center flex flex-col justify-center items-center text-center"
        style={{ backgroundImage: `url(${bangkok.img})` }}
      >
        <p className="tracking-widest text-gray-200 text-sm uppercase opacity-80">{bangkok.title} – {bangkok.country}</p>
        <h1 className="text-5xl text-white font-bold mt-2">TRAVEL GUIDE</h1>
        <p className="max-w-xl text-gray-200 mt-4 text-sm opacity-70">{bangkok.description.slice(0, 120)}...</p>
      </div>


      <div className="max-w-6xl mx-auto py-16 px-6 space-y-16">


        <div className="grid md:grid-cols-2 gap-8">
          <img
            src={bangkok.galerey[0]}
            className="rounded-lg object-cover w-full h-[300px]"
          />
          <div>
            <h2 className="text-pink-500 font-semibold text-sm">LOCATION AND</h2>
            <h1 className="text-3xl font-bold mb-4">HOW TO GET THERE</h1>
            <p className={`text-sm leading-relaxed ${smallText} h-[300px] overflow-y-scroll pr-2 scrollbar-thin scrollbar-thumb-rounded transition-colors duration-300
              ${darkMode ? "scrollbar-thumb-[#4F7CFF] scrollbar-track-[#1B3A6F]" : "scrollbar-thumb-[#0D2242] scrollbar-track-[#F4F4F4]"}`}>
              {bangkok.description.slice(0, 420)}
            </p>
            <button className={`mt-6 px-6 py-2 rounded-full text-sm transition-colors duration-300 ${buttonBg}`}>
              READ MORE
            </button>
          </div>
        </div>


        <div className={`grid md:grid-cols-2 gap-8 ${darkMode ? "" : ""}`}>
          <div>
            <h2 className="text-pink-500 font-semibold text-sm">INTRODUCING</h2>
            <h1 className="text-3xl font-bold mb-4">BANGKOK</h1>
            <p className={`text-sm leading-relaxed ${smallText} h-[300px] overflow-y-scroll pr-2 scrollbar-thin scrollbar-thumb-rounded transition-colors duration-300
              ${darkMode ? "scrollbar-thumb-[#4F7CFF] scrollbar-track-[#1B3A6F]" : "scrollbar-thumb-[#0D2242] scrollbar-track-[#F4F4F4]"}`}>
              {bangkok.description.slice(420, 820)}
            </p>
            <button className={`mt-6 px-6 py-2 rounded-full text-sm transition-colors duration-300 ${buttonBg}`}>
              READ MORE
            </button>
          </div>
          <img
            src={bangkok.galerey[1]}
            className="rounded-lg object-cover w-full h-[300px]"
          />
        </div>


        <div className="grid md:grid-cols-2 gap-8">
          <img
            src={bangkok.galerey[2]}
            className="rounded-lg object-cover w-full h-[300px]"
          />
          <div>
            <h2 className="text-pink-500 font-semibold text-sm">WHAT TO DO IN</h2>
            <h1 className="text-3xl font-bold mb-4">BANGKOK</h1>
            <p className={`text-sm leading-relaxed ${smallText} h-[300px]  pr-2 transition-colors duration-300
              ${darkMode ? "scrollbar-thumb-[#4F7CFF] scrollbar-track-[#1B3A6F]" : ""}`}>
              Street food, temples, nightlife, floating markets and unforgettable city views make Bangkok one of Asia’s top destinations.
            </p>
            <button className={`mt-6 px-6 py-2 rounded-full text-sm transition-colors duration-300 ${buttonBg}`}>
              READ MORE
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {["EVENTS","NIGHTLIFE","SHOPPING","FOOD","SLEEP","ARTICLES"].map((item, i) => (
            <div className={`border-[1px] p-2 rounded-xl transition-colors duration-300 ${cardBg} ${cardHover}`} key={i}>
              <img
                src={bangkok.galerey[i % bangkok.galerey.length]}
                className="rounded-md h-[160px] w-full object-cover"
              />
              <p className={`mt-3 font-semibold ${cardText}`}>{item}</p>
            </div>
          ))}
        </div>
      </div>


      <div
        id="nu"
        onClick={() => setDarkMode(!darkMode)}
        className="w-16 h-16 fixed top-[670px] right-[30px] flex justify-center items-center cursor-pointer rounded-full transition-colors duration-300"
        style={{ backgroundColor: darkMode ? "#0D2242" : "#F4F4F4" }}
      >
        {darkMode ? (
          
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-8 h-8" fill="white">
            <path d="M303.3 112.7C196.2 121.2 112 210.8 112 320C112 434.9 205.1 528 320 528C353.3 528 384.7 520.2 412.6 506.3C309.2 482.9 232 390.5 232 280C232 214.2 259.4 154.9 303.3 112.7zM64 320C64 178.6 178.6 64 320 64C339.4 64 358.4 66.2 376.7 70.3C386.6 72.5 394 80.8 395.2 90.8C396.4 100.8 391.2 110.6 382.1 115.2C321.5 145.4 280 207.9 280 280C280 381.6 362.4 464 464 464C469 464 473.9 463.8 478.8 463.4C488.9 462.6 498.4 468.2 502.6 477.5C506.8 486.8 504.6 497.6 497.3 504.6C451.3 548.8 388.8 576 320 576C178.6 576 64 461.4 64 320z"/>
          </svg>
        ) : (
          
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-8 h-8" fill="black">
            <path d="M210.2 53.9C217.6 50.8 226 51.7 232.7 56.1L320.5 114.3L408.3 56.1C415 51.7 423.4 50.9 430.8 53.9C438.2 56.9 443.4 63.5 445 71.3L465.9 174.5L569.1 195.4C576.9 197 583.5 202.4 586.5 209.7C589.5 217 588.7 225.5 584.3 232.2L526.1 320L584.3 407.8C588.7 414.5 589.5 422.9 586.5 430.3C583.5 437.7 576.9 443.1 569.1 444.6L465.8 465.4L445 568.7C443.4 576.5 438 583.1 430.7 586.1C423.4 589.1 414.9 588.3 408.2 583.9L320.4 525.7L232.6 583.9C225.9 588.3 217.5 589.1 210.1 586.1C202.7 583.1 197.3 576.5 195.8 568.7L175 465.4L71.7 444.5C63.9 442.9 57.3 437.5 54.3 430.2C51.3 422.9 52.1 414.4 56.5 407.7L114.7 320L56.5 232.2C52.1 225.5 51.3 217.1 54.3 209.7C57.3 202.3 63.9 196.9 71.7 195.4L175 174.6L195.9 71.3C197.5 63.5 202.9 56.9 210.2 53.9zM239.6 320C239.6 275.6 275.6 239.6 320 239.6C364.4 239.6 400.4 275.6 400.4 320C400.4 364.4 364.4 400.4 320 400.4C275.6 400.4 239.6 364.4 239.6 320zM448.4 320C448.4 249.1 390.9 191.6 320 191.6C249.1 191.6 191.6 249.1 191.6 320C191.6 390.9 249.1 448.4 320 448.4C390.9 448.4 448.4 390.9 448.4 320z"/>
          </svg>
        )}
      </div>

    </div>
  );
}
