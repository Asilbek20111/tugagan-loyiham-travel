import { ProducktsData } from "../../public/json/json";


export default function Payments() {
  const products = ProducktsData;

  return (
    <div className="min-h-screen bg-[#0D2242] p-6 pt-[150px] text-[#EAF0FF]">


      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Travel Payments</h1>
        <p className="text-sm text-[#9FB3D9]">
          Packages & transport prices
        </p>
      </div>


      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">


        <div className="lg:col-span-2 rounded-2xl bg-[#102A52] p-6">
          <h3 className="mb-4 font-semibold">Available Packages</h3>

          <div className="space-y-4 overflow-hidden">
            {products?.length > 0 && products.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-xl bg-[#0D2242] p-4"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-24 w-24 rounded-lg object-cover"
                />

                <div className="flex-1">
                  <h4 className="font-semibold">
                    {item.title}, {item.country}
                  </h4>

                  <p className="mt-1 text-sm text-[#9FB3D9] line-clamp-1">
                    {item.description}
                  </p>

                  <div className="mt-2 flex gap-4 text-sm">
                    <div className=" flex items-center gap-3">
                      <svg className=" w-[25px] h-[25px] fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M290.5 287.7L491.4 86.9 359 456.3 290.5 287.7zM457.4 53L256.6 253.8 88 185.3 457.4 53zM38.1 216.8l205.8 83.6 83.6 205.8c5.3 13.1 18.1 21.7 32.3 21.7 14.7 0 27.8-9.2 32.8-23.1L570.6 8c3.5-9.8 1-20.6-6.3-28s-18.2-9.8-28-6.3L39.4 151.7c-13.9 5-23.1 18.1-23.1 32.8 0 14.2 8.6 27 21.7 32.3z" /></svg>
                      <span>
                        {item.plane}
                      </span>
                    </div>

                    <div className=" flex items-center gap-3">
                      <svg className=" w-[25px] h-[25px] fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M135.2 117.4l-26.1 74.6 293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 192c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-32-320 0 0 32c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 304a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z" /></svg>
                      <span>
                        {item.car}
                      </span>
                    </div>

                    <div className=" flex items-center gap-3">
                      <svg className=" w-[25px] h-[25px] fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M0 96C0 43 43 0 96 0L288 0c53 0 96 43 96 96l0 256c0 40.1-24.6 74.5-59.5 88.8l53.9 63.7c8.6 10.1 7.3 25.3-2.8 33.8s-25.3 7.3-33.8-2.8l-74-87.5-151.3 0-74 87.5c-8.6 10.1-23.7 11.4-33.8 2.8s-11.4-23.7-2.8-33.8l53.9-63.7C24.6 426.5 0 392.1 0 352L0 96zm64 32l0 96c0 17.7 14.3 32 32 32l192 0c17.7 0 32-14.3 32-32l0-96c0-17.7-14.3-32-32-32L96 96c-17.7 0-32 14.3-32 32zM192 384a32 32 0 1 0 0-64 32 32 0 1 0 0 64z" /></svg>
                      <span>
                        {item.train}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">

                  <p className="text-sm text-[#9FB3D9]">Rating</p>
                  <p className="font-semibold text-[#4F7CFF]">
                    ⭐ {item.rating?.rate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">


          <div className="rounded-2xl bg-[#102A52] p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B3A6F]">
              🔒
            </div>
            <h4 className="font-semibold">Secure Payment</h4>
            <p className="mt-2 text-sm text-[#9FB3D9]">
              All transactions are encrypted
            </p>
          </div>


          <div className="h-[700px] gap-2 overflow-scroll">
            {products?.length > 0 && products.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl mb-6 bg-[#102A52] p-6"
              >
                <h4 className="mb-3 font-semibold">Package Preview</h4>

                <img
                  src={item.gallery?.[0] || item.img}
                  alt={item.title}
                  className="mb-3 h-32 w-full rounded-lg object-cover"
                />

                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-[#9FB3D9]">{item.country}</p>

                <h2 className="my-3 text-3xl font-bold text-[#4F7CFF]">
                  {item.plane}
                </h2>

                <button className="w-full rounded-lg bg-[#4F7CFF] py-2 text-sm font-semibold text-white hover:opacity-90">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}