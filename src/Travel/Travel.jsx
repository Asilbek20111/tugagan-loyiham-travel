import { ProducktsData } from "../../public/json/json";

export default function TravelGuide() {
  const bangkok = ProducktsData.find((i) => i.title === "Bangkok");

  return (
    <div className="bg-[#05203C] pt-[70px] text-white"> 

      <div
        className="h-[420px] bg-cover bg-center flex flex-col justify-center items-center text-center"
        style={{ backgroundImage: `url(${bangkok.img})` }}
      >
        <p className="tracking-widest text-sm uppercase opacity-80">
          Bangkok – Krung Thep Maha Nakhon
        </p>
        <h1 className="text-5xl font-bold mt-2">TRAVEL GUIDE</h1>
        <p className="max-w-xl mt-4 text-sm opacity-70">
          Discover culture, food, nightlife and unforgettable experiences
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 py-16 px-6">
        <img
          src={bangkok.galerey[0]}
          className="rounded-lg object-cover w-full h-[300px]"
        />

        <div>
          <h2 className="text-pink-500 font-semibold text-sm">
            LOCATION AND
          </h2>
          <h1 className="text-3xl font-bold mb-4">HOW TO GET THERE</h1>
          <p className="text-sm leading-relaxed opacity-70">
            {bangkok.description.slice(0, 420)}...
          </p>

          <button className="mt-6 px-6 py-2 bg-pink-500 text-white rounded-full text-sm">
            READ MORE
          </button>
        </div>
      </div>

      <div className="bg-[#05203C] py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6">
          <div>
            <h2 className="text-pink-500 font-semibold text-sm">
              INTRODUCING
            </h2>
            <h1 className="text-3xl font-bold mb-4">BANGKOK</h1>
            <p className="text-sm leading-relaxed opacity-70">
              {bangkok.description.slice(420, 820)}...
            </p>

            <button className="mt-6 px-6 py-2 bg-pink-500 text-white rounded-full text-sm">
              READ MORE
            </button>
          </div>

          <img
            src={bangkok.galerey[1]}
            className="rounded-lg object-cover w-full h-[300px]"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 py-16 px-6">
        <img
          src={bangkok.galerey[2]}
          className="rounded-lg object-cover w-full h-[300px]"
        />

        <div>
          <h2 className="text-pink-500 font-semibold text-sm">
            WHAT TO DO IN
          </h2>
          <h1 className="text-3xl font-bold mb-4">BANGKOK</h1>
          <p className="text-sm leading-relaxed opacity-70">
            Street food, temples, nightlife, floating markets and unforgettable
            city views make Bangkok one of Asia’s top destinations.
          </p>

          <button className="mt-6 px-6 py-2 bg-pink-500 text-white rounded-full text-sm">
            READ MORE
          </button>
        </div>
      </div>

      <div className="bg-[#05203C] py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-8 px-6 text-center">
          {[
            "EVENTS",
            "NIGHTLIFE",
            "SHOPPING",
            "FOOD",
            "SLEEP",
            "ARTICLES",
          ].map((item, i) => (
            <div className=" border-[1px] p-2 rounded-xl" key={i}>
              <img
                src={bangkok.galerey[i % bangkok.galerey.length]}
                className="rounded-md h-[160px] w-full object-cover"
              />
              <p className="mt-3 font-semibold text-white">{item}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
