import { json3 } from "../../public/json/json3";

export default function Bizhaqimizda() {
    const produckt = json3
    return (
        <>
            <section className="relative w-full h-screen bg-gray-900 text-white flex items-center justify-center">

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

                    <p className="text-sm md:text-lg leading-relaxed mb-4">
                        AiroLuxe — bu zamonaviy kompaniyalardan biri bolib bu kompaniya sizning istalgan manzildan
                        istalgan manzilga hohlang transport bilan
                        yetib borishga yordam beradi agar bu manzillardagi sayohat qilish uchun yaxshi sharoitga ega
                        bo'lgan manzillarning ham topishni istasangiz shaxsiy websaytimizdafi bookNow bulimiga uting
                        Biz bilang bulganingiz uchun raxmat
                    </p>

                    <p className="text-sm md:text-lg mb-3 leading-relaxed">
                        AiroLuxe — bu 2025-yilning oxirlarida ishga tushirilgan zamonaviy elektron sayohat
                        manzillarini topuvchi Websayt bo'lib,foydalanuvchilarga qiziqarli davlatlar, dam olish maskanlari, mehmon hona va boshqa turdagi
                        manzillar qulay va ishonchli tarzda topib chipta xarid qilish imkonini beradi. Loyiha yosh
                        dasturchi <span className="text-blue-400 underline cursor-pointer">Numonovf A$ilbek</span> tomonidan ishlab chiqilgan bo’lib, mijozlarga
                        qulaylik, tezkor xizmat va zamonaviy interfeysni taqdim etish maqsadida yaratilgan.
                    </p>

                    <hr />

                </div>
            </section>
            <hr />
            <section className="bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
                        Bizning Jamoa
                    </h2>
                    <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {produckt.map((member, index) => (
                            <div
                                key={index}
                                className="bg-white w-[400px] h-[500px] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                            >
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-full h-[280px] object-cover"
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                        {member.name}
                                    </h3>
                                    <p className="text-gray-600 text-sm">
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