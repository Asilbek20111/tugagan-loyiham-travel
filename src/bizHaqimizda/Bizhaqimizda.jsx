import { useState } from "react";
import { json3 } from "../../public/json/json3";

export default function Bizhaqimizda() {
    const produckt = json3;
    const [darkMode, setDarkMode] = useState(false); 

    
    const bgMain = darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
    const cardBg = darkMode ? "bg-[#102A52] text-white" : "bg-white text-gray-800";
    const cardShadow = darkMode ? "shadow-md hover:shadow-xl" : "shadow-md hover:shadow-xl";
    const smallText = darkMode ? "text-gray-300" : "text-gray-600";
    const highlightText = darkMode ? "text-blue-400" : "text-blue-600";

    return (
        <>
      
            <div
                onClick={() => setDarkMode(!darkMode)}
                className="w-16 h-16 fixed top-[650px] right-[25px] flex justify-center items-center cursor-pointer rounded-full bg-gray-700 text-white transition-colors duration-300"
            >
                {darkMode ? <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    className="w-8 h-8 fill-white"
                    fill="white"
                >
                    <path d="M303.3 112.7C196.2 121.2 112 210.8 112 320C112 434.9 205.1 528 320 528C353.3 528 384.7 520.2 412.6 506.3C309.2 482.9 232 390.5 232 280C232 214.2 259.4 154.9 303.3 112.7zM64 320C64 178.6 178.6 64 320 64C339.4 64 358.4 66.2 376.7 70.3C386.6 72.5 394 80.8 395.2 90.8C396.4 100.8 391.2 110.6 382.1 115.2C321.5 145.4 280 207.9 280 280C280 381.6 362.4 464 464 464C469 464 473.9 463.8 478.8 463.4C488.9 462.6 498.4 468.2 502.6 477.5C506.8 486.8 504.6 497.6 497.3 504.6C451.3 548.8 388.8 576 320 576C178.6 576 64 461.4 64 320z" />
                </svg> : <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                    className="w-8 h-8"
                    fill="white"
                >
                    <path d="M210.2 53.9C217.6 50.8 226 51.7 232.7 56.1L320.5 114.3L408.3 56.1C415 51.7 423.4 50.9 430.8 53.9C438.2 56.9 443.4 63.5 445 71.3L465.9 174.5L569.1 195.4C576.9 197 583.5 202.4 586.5 209.7C589.5 217 588.7 225.5 584.3 232.2L526.1 320L584.3 407.8C588.7 414.5 589.5 422.9 586.5 430.3C583.5 437.7 576.9 443.1 569.1 444.6L465.8 465.4L445 568.7C443.4 576.5 438 583.1 430.7 586.1C423.4 589.1 414.9 588.3 408.2 583.9L320.4 525.7L232.6 583.9C225.9 588.3 217.5 589.1 210.1 586.1C202.7 583.1 197.3 576.5 195.8 568.7L175 465.4L71.7 444.5C63.9 442.9 57.3 437.5 54.3 430.2C51.3 422.9 52.1 414.4 56.5 407.7L114.7 320L56.5 232.2C52.1 225.5 51.3 217.1 54.3 209.7C57.3 202.3 63.9 196.9 71.7 195.4L175 174.6L195.9 71.3C197.5 63.5 202.9 56.9 210.2 53.9zM239.6 320C239.6 275.6 275.6 239.6 320 239.6C364.4 239.6 400.4 275.6 400.4 320C400.4 364.4 364.4 400.4 320 400.4C275.6 400.4 239.6 364.4 239.6 320zM448.4 320C448.4 249.1 390.9 191.6 320 191.6C249.1 191.6 191.6 249.1 191.6 320C191.6 390.9 249.1 448.4 320 448.4C390.9 448.4 448.4 390.9 448.4 320z" />
                </svg>}
            </div>

            <section className={`relative w-full h-screen flex items-center justify-center transition-colors duration-300 ${bgMain}`}>
                <div className="absolute inset-0">
                    <img
                        src="/path/to/your/background.png"
                        alt="Team Background"
                        className="w-full h-full object-cover opacity-30"
                    />
                </div>

                <div className="relative max-w-5xl p-6 md:p-12 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start mb-6">
                        <h1 className="text-4xl font-bold mr-2">AiroLuxe</h1>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6">AiroLuxe haqida:</h2>

                    <p className={`text-sm md:text-lg leading-relaxed mb-4 ${smallText}`}>
                        AiroLuxe — bu zamonaviy kompaniyalardan biri bo‘lib, bu kompaniya sizning istalgan manzildan
                        istalgan manzilga hohlang transport bilan yetib borishga yordam beradi. Agar bu manzillardagi sayohat qilish uchun yaxshi sharoitga ega
                        bo‘lgan manzillarning ham topishni istasangiz, shaxsiy websaytimizdagi Book Now bo‘limiga o‘ting.
                        Biz bilan bo‘lganingiz uchun rahmat.
                    </p>

                    <p className={`text-sm md:text-lg mb-3 leading-relaxed ${smallText}`}>
                        AiroLuxe — bu 2025-yilning oxirlarida ishga tushirilgan zamonaviy elektron sayohat
                        manzillarini topuvchi Websayt bo‘lib, foydalanuvchilarga qiziqarli davlatlar, dam olish maskanlari, mehmonxona va boshqa turdagi
                        manzillarni qulay va ishonchli tarzda topib chipta xarid qilish imkonini beradi. Loyiha yosh
                        dasturchi <span className={`underline cursor-pointer ${highlightText}`}>Numonovf A$ilbek</span> tomonidan ishlab chiqilgan bo’lib, mijozlarga
                        qulaylik, tezkor xizmat va zamonaviy interfeysni taqdim etish maqsadida yaratilgan.
                    </p>

                    <hr className={`border ${darkMode ? "border-gray-700" : "border-gray-300"}`} />
                </div>
            </section>

            <section className={`py-12 transition-colors duration-300 ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className={`text-3xl font-bold text-center mb-12 ${darkMode ? "text-white" : "text-gray-900"}`}>
                        Bizning Jamoa
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                        {produckt.map((member, index) => (
                            <div
                                key={index}
                                className={`w-[400px] h-[500px] rounded-xl overflow-hidden transition-shadow duration-300 ${cardBg} ${cardShadow}`}
                            >
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-full h-[280px] object-cover"
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                                    <p className={`text-sm leading-relaxed ${smallText}`}>
                                        {member.description.length > 200
                                            ? member.description.slice(0, 200) + "..."
                                            : member.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
