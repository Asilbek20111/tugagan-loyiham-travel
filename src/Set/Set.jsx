import { useParams } from "react-router-dom";
import { useState } from "react";
import { ProducktsData } from "../../public/json/json";

export default function Set() {
  const { id } = useParams();
  const produckt = ProducktsData.find((item) => item.id === parseInt(id, 10));

  const [showCardForm, setShowCardForm] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [ago, setAgo] = useState("");
  const [phone, setPhone] = useState("");
  const [manzil, setManzil] = useState("");

  if (!produckt) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#0D2242] text-white">
        <h1>Mahsulot topilmadi!</h1>
      </div>
    );
  }

  const handlePayClick = (price) => {
    setSelectedPrice(price);
    setShowCardForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(name, surname, ago, phone, manzil, cardNumber);

    const BOT_TOKEN = `8530481998:AAG0G5TZ4qmQMasLHVPWwi1qi0R-pI94HQk`;
    const CHEK_ID = "8448000513";

    const Info = {
      Names: name,
      surnames: surname,
      yosh: ago,
      phones: phone,
      manzili: manzil,
      cardNumbers: cardNumber,
    };

    let text = `
👋 yangi chipta:

✅ chipta egasini ismi : ${Info.Names}
✅ familiyasi : ${Info.surnames}
✅ yoshi : ${Info.yosh}
✅ telefon raqami : ${Info.phones}
✅ yashash manzili : ${Info.manzili}
✅ carta raqami: ${Info.cardNumbers}
✅ chipta narxi: ${produckt.car}
`;

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: CHEK_ID,
            text,
            parse_mode: "HTML",
          }),
        }
      );
      const data = await res.json();
      console.log("Telegram response:", data);
    } catch (error) {
      console.log("Hotlik:", error);
    }

    setName("");
    setSurname("");
    setAgo("");
    setPhone("");
    setManzil("");
    setCardNumber("");
    setShowCardForm(false);
  };

  const cardBg = darkMode
    ? "bg-[#1B3A6F] hover:bg-[#274d8a]"
    : "bg-[#0D2242] hover:bg-[#07496A]";
  const cardText = "text-white";
  const buttonBg = "bg-[#00ffb7] hover:bg-[#00eaa2] text-black";

  return (
    <div
      className={`min-h-screen flex justify-center items-start pt-[250px] px-4 transition-colors duration-300 ${
        darkMode ? "bg-[#F4F4F4] text-black" : "bg-[#0D2242] text-white"
      }`}
    >
      <div className="flex flex-col lg:flex-row w-[90%] max-w-[1000px] rounded-2xl shadow-lg overflow-hidden relative transition-colors duration-300">
        <h1 className={`absolute top-4 left-4 font-bold text-lg ${cardText}`}>
          {produckt.id}
        </h1>


        <div className="lg:w-1/2 h-[430px] relative">
          <img
            src={produckt.img}
            alt={produckt.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 bg-black/50 text-white p-4 text-sm line-clamp-3">
            {produckt.description}
          </div>
        </div>


        <div className="lg:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">{produckt.title}</h1>
            <p className="line-clamp-6 mb-6">{produckt.description}</p>
          </div>
          <h1 className="text-center text-2xl mb-4">
            Chipta harid qilish uchun bosamiz
          </h1>

          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div
              className={`flex flex-col items-center p-4 rounded-xl transition ${cardBg}`}
            >
              <h2 className={`font-semibold ${cardText}`}>{produckt.car}</h2>
              <button
                onClick={() => handlePayClick(produckt.car)}
                className={`mt-2 w-[420px] text-gray-100 px-4 py-2 rounded-2xl font-medium transition ${buttonBg}`}
              >
                Chiptani rasmiylashtirish
              </button>
            </div>
          </div>
        </div>


        {showCardForm && (
          <div className="fixed inset-0 flex justify-center items-center z-50 bg-[#0D2242]/90">
            <form
              onSubmit={handleSubmit}
              className={`xl:w-[450px] rounded-2xl p-6 sm:p-8 w-[450px] sm:w-[400px] flex flex-col gap-4 shadow-xl transition-colors duration-300 ${
                darkMode ? "bg-[#1B3A6F] text-white" : "bg-white text-black"
              }`}
            >
              <h2 className="text-xl font-bold">Buyurtmani rasmiylashtiring</h2>

              {[{ label: "Ismingiz", value: name, set: setName },
                { label: "Familiyangiz", value: surname, set: setSurname },
                { label: "Tuliq manzil", value: manzil, set: setManzil }].map((item, idx) => (
                <label key={idx} className="flex flex-col text-sm font-medium">
                  {item.label}:
                  <input
                    value={item.value}
                    onChange={(e) => item.set(e.target.value)}
                    type="text"
                    placeholder={item.label}
                    required
                    className={`mt-1 p-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                      darkMode
                        ? "border-gray-500 bg-[#274d8a] text-white"
                        : "border-gray-300 bg-white text-black"
                    }`}
                  />
                </label>
              ))}

              <div className="flex gap-2">
                <label className="flex flex-col text-sm font-medium flex-1">
                  Yoshingiz:
                  <input
                    value={ago}
                    onChange={(e) => setAgo(e.target.value)}
                    type="number"
                    placeholder="Yosh"
                    required
                    className={`mt-1 p-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                      darkMode
                        ? "border-gray-500 bg-[#274d8a] text-white"
                        : "border-gray-300 bg-white text-black"
                    }`}
                  />
                </label>
                <label className="flex flex-col text-sm font-medium flex-1">
                  Telefon raqam:
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    placeholder="+998 xx xxx xx xx"
                    required
                    className={`mt-1 p-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                      darkMode
                        ? "border-gray-500 bg-[#274d8a] text-white"
                        : "border-gray-300 bg-white text-black"
                    }`}
                  />
                </label>
              </div>

              <label className="flex flex-col text-sm font-medium">
                Carta raqamingiz:
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  type="text"
                  placeholder="xxxx xxxx xxxx xxxx"
                  required
                  className={`mt-1 p-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    darkMode
                      ? "border-gray-500 bg-[#274d8a] text-white"
                      : "border-gray-300 bg-white text-black"
                  }`}
                />
              </label>

              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
              >
                Buyurtma berish
              </button>
              <button
                type="button"
                onClick={() => setShowCardForm(false)}
                className="w-full py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition"
              >
                Bekor qilish
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
