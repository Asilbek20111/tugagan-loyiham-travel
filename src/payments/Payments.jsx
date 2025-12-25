import { useState } from "react";
import { ProducktsData } from "../../public/json/json";
import { Link } from "react-router-dom";

export default function Payments() {
  const products = ProducktsData;

  const [darkMode, setDarkMode] = useState(true);
  const [selectedTypes, setSelectedTypes] = useState({});


  const bgMain = darkMode ? "bg-[#05203C] text-white" : "bg-[#f0f6ff] text-[#05203C]";
  const cardBg = darkMode ? "bg-[#0D2242]" : "bg-white";
  const cardHover = darkMode ? "hover:bg-[#15365C]" : "hover:bg-[#e6f0ff]";
  const cardText = darkMode ? "text-white" : "text-[#05203C]";
  const smallText = darkMode ? "text-gray-300" : "text-gray-600";
  const priceText = darkMode ? "text-[#00BFFF]" : "text-[#0077b6]";
  const buttonBgSelected = darkMode ? "bg-[#00BFFF] text-white" : "bg-[#0077b6] text-white";
  const buttonBgUnselected = darkMode ? "bg-[#15365C] text-white" : "bg-[#e0e0e0] text-[#05203C]";

  const handleSelectType = (id, type) => {
    setSelectedTypes(prev => ({ ...prev, [id]: type }));
  };

  return (
    <div className={`min-h-screen p-6 pt-[80px] transition-colors duration-300 ${bgMain}`}>


      <div className="mb-6">
        <h1 className={`text-2xl font-semibold ${cardText}`}>Travel Payments</h1>
        <p className={`text-sm ${smallText}`}>Packages & transport prices</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 min-h-screen">


        <div className="lg:col-span-2 h-full overflow-y-auto rounded-2xl p-6 transition-colors duration-300">
          <h3 className={`mb-4 font-semibold ${cardText}`}>Available Packages</h3>

          <div className="space-y-4">
            {products.map((item) => {
              const selectedType = selectedTypes[item.id] || "plane";
              return (
                <div
                  key={item.id}
                  className={`flex gap-4 rounded-xl p-4 transition-colors duration-300 ${cardBg} ${cardHover}`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className={`font-semibold ${cardText}`}>{item.title}, {item.country}</h4>
                    <p className={`mt-1 text-sm line-clamp-1 ${smallText}`}>{item.description}</p>

                    <div className="mt-3 flex gap-5 text-sm">
                      <div
                        onClick={() => handleSelectType(item.id, "plane")}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1 ${selectedType === "plane" ? buttonBgSelected : buttonBgUnselected}`}
                      >
                        ✈️ <span>{item.plane}</span>
                      </div>
                      <div
                        onClick={() => handleSelectType(item.id, "car")}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1 ${selectedType === "car" ? buttonBgSelected : buttonBgUnselected}`}
                      >
                        🚗 <span>{item.car}</span>
                      </div>
                      <div
                        onClick={() => handleSelectType(item.id, "train")}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1 ${selectedType === "train" ? buttonBgSelected : buttonBgUnselected}`}
                      >
                        🚆 <span>{item.train}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`text-sm ${smallText}`}>Rating</p>
                    <p className={`font-semibold ${priceText}`}>⭐ {item.rating?.rate}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>


        <div className="space-y-6 h-full overflow-y-auto">

        
          <div className={`rounded-2xl p-6 text-center transition-colors duration-300 ${cardBg}`}>
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#00BFFF]">🔒</div>
            <h4 className={cardText}>Secure Payment</h4>
            <p className={`mt-2 text-sm ${smallText}`}>All transactions are encrypted</p>
          </div>

          
          {products.map((item) => {
            const selectedType = selectedTypes[item.id] || "plane";
            return (
              <div key={item.id} className={`mb-6 rounded-2xl p-6 transition-colors duration-300 ${cardBg}`}>
                <h4 className={`mb-3 font-semibold ${cardText}`}>Package Preview</h4>
                <img
                  src={item.gallery?.[0] || item.img}
                  alt={item.title}
                  className="mb-3 h-32 w-full rounded-lg object-cover"
                />
                <p className={cardText}>{item.title}</p>
                <p className={`text-sm ${smallText}`}>{item.country}</p>

                <h2 className={`my-3 text-3xl font-bold ${priceText}`}>
                  {selectedType === "plane" && item.plane}
                  {selectedType === "car" && item.car}
                  {selectedType === "train" && item.train}
                </h2>

                <Link
                  to={`/Payments/${item.id}`}
                  className="w-full rounded-lg px-2 bg-[#00BFFF] py-2 text-sm font-semibold text-white hover:opacity-90"
                >
                  Book Now
                </Link>
              </div>
            )
          })}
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
