import { ProducktsData } from "../../public/json/json";

export default function Set() {
    const reduce = ProducktsData.slice(0, 1);

    const click = () => {
        alert(`chipta buyuritma qilindi narxi ${reduce.map((item) => item.car)}`);
    };
    const click1 = () => {
        alert(`chipta buyuritma qilindi narxi ${reduce.map((item) => item.train)}`);
    };
    const click2 = () => {
        alert(`chipta buyuritma qilindi narxi ${reduce.map((item) => item.plane)}`);
    };

    return (
        <div className="min-h-screen flex justify-center items-start pt-[250px] bg-[#0D2242] px-4">
            {reduce.map((item) => (
                <div
                    key={item.id}
                    className="flex flex-col lg:flex-row w-[90%] max-w-[1000px] bg-[#102A52] rounded-2xl shadow-lg overflow-hidden"
                >
                    {/* Image */}
                    <div className="lg:w-1/2 h-[430px] relative">
                        <img
                            src={item.galerey || item.img}
                            alt={item.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 bg-black/50 text-white p-4 text-sm line-clamp-3">
                            {item.description}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="lg:w-1/2 p-6 flex flex-col justify-between text-white">
                        <div>
                            <h1 className="text-4xl font-bold mb-4">{item.title}</h1>
                            <p className="text-[#9FB3D9] line-clamp-6 mb-6">{item.description}</p>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col md:flex-row gap-4 justify-between">
                            {/* Car */}
                            <div className="flex flex-col items-center bg-[#1B3A6F] p-4 rounded-xl hover:bg-[#274d8a] transition">
                                <svg
                                    className="mb-2 fill-white w-[45px] h-[45px] sm:w-[35px] sm:h-[35px]"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                >
                                    <path d="M135.2 117.4l-26.1 74.6 293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 192c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-32-320 0 0 32c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 304a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z" />
                                </svg>
                                <h2 className="font-semibold">{item.car}</h2>
                                <button className="mt-2 px-4 py-2 bg-[#00ffb7] rounded-2xl font-medium hover:bg-[#00eaa2] transition" onClick={click}>
                                    Tolash
                                </button>
                            </div>

                            {/* Train */}
                            <div className="flex flex-col items-center bg-[#1B3A6F] p-4 rounded-xl hover:bg-[#274d8a] transition">
                                <svg
                                    className="mb-2 fill-white w-[45px] h-[45px] sm:w-[35px] sm:h-[35px]"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 384 512"
                                >
                                    <path d="M288 48c26.5 0 48 21.5 48 48l0 96-288 0 0-96c0-26.5 21.5-48 48-48l192 0zM0 192L0 352c0 40.1 24.6 74.5 59.5 88.8L5.7 504.5c-8.6 10.1-7.3 25.3 2.8 33.8s25.3 7.3 33.8-2.8l74-87.5 151.3 0 74 87.5c8.6 10.1 23.7 11.4 33.8 2.8s11.4-23.7 2.8-33.8l-53.9-63.7C359.4 426.5 384 392.1 384 352l0-256c0-53-43-96-96-96L96 0C43 0 0 43 0 96l0 96zM336 352c0 26.5-21.5 48-48 48L96 400c-26.5 0-48-21.5-48-48l0-112 288 0 0 112zm-144 0a32 32 0 1 0 0-64 32 32 0 1 0 0 64z" />
                                </svg>
                                <h2 className="font-semibold">{item.train}</h2>
                                <button className="mt-2 px-4 py-2 bg-[#00ffb7] rounded-2xl font-medium hover:bg-[#00eaa2] transition" onClick={click1}>
                                    Tolash
                                </button>
                            </div>

                            {/* Plane */}
                            <div className="flex flex-col items-center bg-[#1B3A6F] p-4 rounded-xl hover:bg-[#274d8a] transition">
                                <svg
                                    className="mb-2 fill-white w-[45px] h-[45px] sm:w-[35px] sm:h-[35px]"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 576 512"
                                >
                                    <path d="M290.5 287.7L491.4 86.9 359 456.3 290.5 287.7zM457.4 53L256.6 253.8 88 185.3 457.4 53zM38.1 216.8l205.8 83.6 83.6 205.8c5.3 13.1 18.1 21.7 32.3 21.7 14.7 0 27.8-9.2 32.8-23.1L570.6 8c3.5-9.8 1-20.6-6.3-28s-18.2-9.8-28-6.3L39.4 151.7c-13.9 5-23.1 18.1-23.1 32.8 0 14.2 8.6 27 21.7 32.3z" />
                                </svg>  
                                <h2 className="font-semibold">{item.plane}</h2>
                                <button className="mt-2 px-4 py-2 bg-[#00ffb7] rounded-2xl font-medium hover:bg-[#00eaa2] transition" onClick={click2}>
                                    Tolash
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
