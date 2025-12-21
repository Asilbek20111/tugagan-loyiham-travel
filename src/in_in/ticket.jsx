import { ProducktsData } from "../../public/json/json";

export default function Ticket() {
  const produckt = ProducktsData;

  return (
    <>
      <div className="">
        <div className="w-full h-[80px] bg-[#0D2242] border-b border-gray-700"></div>

        <div className="min-h-screen bg-[#0D2242] p-6">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl bg-[#0D2242] p-5 shadow-sm border border-gray-700">
              <div className="flex justify-between text-sm text-gray-300">
                <span>Total Booked</span><span>⋯</span>
              </div>
              <h2 className="mt-2 text-3xl font-bold text-white">24.590</h2>
              <div className="mt-3 flex items-end justify-between">
                <span className="rounded bg-indigo-50 px-2 py-1 text-xs text-indigo-600">
                  ↑ +12.08%
                </span>
                <svg width="90" height="35" viewBox="0 0 100 40">
                  <path d="M2 30 C20 20 35 25 50 18 65 10 80 20 98 6"
                    stroke="#6366F1" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0D2242] p-5 shadow-sm border border-gray-700">
              <div className="flex justify-between text-sm text-gray-300">
                <span>30 days Revenue</span><span>⋯</span>
              </div>
              <h2 className="mt-2 text-3xl font-bold text-white">$18.680</h2>
              <div className="mt-3 flex items-end justify-between">
                <span className="rounded bg-red-50 px-2 py-1 text-xs text-red-500">
                  ↓ -11.08%
                </span>
                <svg width="90" height="35" viewBox="0 0 100 40">
                  <path d="M2 10 C20 20 35 15 50 25 70 35 85 25 98 30"
                    stroke="#EF4444" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
            </div>


            <div className="rounded-2xl bg-[#0D2242] p-5 shadow-sm border border-gray-700">
              <div className="flex justify-between text-sm text-gray-300">
                <span>Total Customers</span><span>⋯</span>
              </div>
              <h2 className="mt-2 text-3xl font-bold text-white">16.680</h2>
              <div className="mt-3 flex items-end justify-between">
                <span className="rounded bg-emerald-50 px-2 py-1 text-xs text-emerald-600">
                  ↑ 11.08%
                </span>
                <svg width="90" height="35" viewBox="0 0 100 40">
                  <path d="M2 28 C18 16 35 22 50 12 68 6 82 20 98 15"
                    stroke="#10B981" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
            </div>


            <div className="rounded-2xl bg-[#0D2242] p-5 shadow-sm border border-gray-700">
              <div className="flex justify-between text-sm text-gray-300">
                <span>Tour Packages</span><span>⋯</span>
              </div>
              <h2 className="mt-2 text-3xl font-bold text-white">$20.680</h2>
              <div className="mt-3 flex items-end justify-between">
                <span className="rounded bg-amber-50 px-2 py-1 text-xs text-amber-600">
                  ↑ 11.08%
                </span>
                <svg width="90" height="35" viewBox="0 0 100 40">
                  <path d="M2 22 C22 12 40 18 55 10 70 18 85 14 98 20"
                    stroke="#F59E0B" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
            </div>

          </div>


          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">


            <div className="lg:col-span-2 rounded-2xl bg-[#0D2242] p-5 shadow-sm border border-gray-700">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-white">Recent Booking</h3>

                <div className=" flex gap-5">
                  <button className="text-sm text-indigo-400">Edit</button>
                  <svg className=" fill-white  w-[25px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M441 58.9L453.1 71c9.4 9.4 9.4 24.6 0 33.9L424 134.1 377.9 88 407 58.9c9.4-9.4 24.6-9.4 33.9 0zM209.8 256.2L344 121.9 390.1 168 255.8 302.2c-2.9 2.9-6.5 5-10.4 6.1l-58.5 16.7 16.7-58.5c1.1-3.9 3.2-7.5 6.1-10.4zM373.1 25L175.8 222.2c-8.7 8.7-15 19.4-18.3 31.1l-28.6 100c-2.4 8.4-.1 17.4 6.1 23.6s15.2 8.5 23.6 6.1l100-28.6c11.8-3.4 22.5-9.7 31.1-18.3L487 138.9c28.1-28.1 28.1-73.7 0-101.8L474.9 25C446.8-3.1 401.2-3.1 373.1 25zM88 64C39.4 64 0 103.4 0 152L0 424c0 48.6 39.4 88 88 88l272 0c48.6 0 88-39.4 88-88l0-112c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 112c0 22.1-17.9 40-40 40L88 464c-22.1 0-40-17.9-40-40l0-272c0-22.1 17.9-40 40-40l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24L88 64z" /></svg>
                </div>
              </div>

              <table className="w-full text-sm text-gray-200 border border-gray-600">
                <thead className="border-b border-gray-600 text-gray-300">
                  <tr className="text-left">
                    <th className="py-3 border-r p-2 border-gray-600">Package</th>
                    <th className="border-r p-2 border-gray-600">Plane</th>
                    <th className="border-r p-2 border-gray-600">Car</th>
                    <th className="border-r p-2 border-gray-600">Train</th>
                    <th className="p-2">Rating</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-700">
                  {produckt.slice(0, 5).map((item) => (
                    <tr key={item.id} className="hover:bg-gray-800 border-b border-gray-700">

                      <td className="flex items-center gap-3 py-3 px-3 border-r border-gray-700">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-white">{item.title}</p>
                          <p className="text-xs text-gray-300">{item.country}</p>
                        </div>
                      </td>

                      <td className="text-indigo-400 p-1 font-medium border-r border-gray-700">
                        {item.plane}
                      </td>
                      <td className="text-emerald-400 p-2 font-medium border-r border-gray-700">
                        {item.car}
                      </td>
                      <td className="text-amber-400 p-2 font-medium border-r border-gray-700">
                        {item.train}
                      </td>

                      <td className="text-yellow-400 p-2">{item.rating.rate} ★</td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-6">

              <div className="rounded-2xl bg-[#0D2242] p-5 shadow-sm border border-gray-700">
                <h3 className="mb-4 font-semibold text-white">Recent Transactions</h3>

                <div className="space-y-3 text-sm text-gray-200">
                  <div className="flex justify-between border-b border-gray-700 py-2">
                    <div className="flex items-center gap-2">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Shavkat_Mirziyoyev.jpg" className="h-8 w-8 rounded-full" />
                      <h1>Shavkat Mirziyoyev Miromonovich</h1>
                    </div>
                    <span>$432.00</span>
                  </div>

                  <div className="flex justify-between border-b border-gray-700 py-2">
                    <div className="flex items-center gap-2">
                      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTezhW3P9VrEx4GjyGvKgAzixf4C_kshnkreQ&s" className="h-8 w-8 rounded-full" />
                      <h1>Alisher Tojiyev</h1>
                    </div>
                    <span>$424.90</span>
                  </div>
                </div>

                <button className="mt-4 text-sm text-indigo-400">View All →</button>
              </div>

              <div className="rounded-2xl bg-[#0D2242] p-5 shadow-sm border border-gray-700">
                <div className="flex justify-between mb-3">
                  <h3 className="font-semibold text-white">Ads Overview</h3>
                  <span className="text-emerald-400 font-semibold">5763</span>
                </div>

                <div className="space-y-2 text-sm text-gray-200">
                  <div className="flex justify-between border-b border-gray-700 py-1"><span>Facebook</span><span>75%</span></div>
                  <div className="flex justify-between border-b border-gray-700 py-1"><span>LinkedIn</span><span>70%</span></div>
                  <div className="flex justify-between border-b border-gray-700 py-1"><span>Instagram</span><span>60%</span></div>
                  <div className="flex justify-between border-b border-gray-700 py-1"><span>TikTok</span><span>56%</span></div>
                  <div className="flex justify-between py-1"><span>Twitter</span><span>46%</span></div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </>
  );
}
