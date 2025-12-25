export default function Pg_notfound() {
  return (
    <div className="relative w-full h-screen bg-[#0D2242] overflow-hidden flex flex-col items-center justify-center text-white">
      

      <div className="absolute w-[400px] h-[400px] rounded-full bg-red-500 opacity-60 animate-fly1 blur-[200px] shadow-[0_0_60px_#FF0000]"></div>
      <div className="absolute w-[400px] h-[400px] rounded-full bg-blue-500 opacity-60 animate-fly2 blur-[200px] shadow-[0_0_60px_#00FFFF]"></div>


      <div className="w-[100px] h-[2px] bg-red-500 mb-8 animate-pulse"></div>


      <div className="flex flex-row items-center justify-center">
        <h1 className="text-[250px] font-bold animate-bounce-slow">4</h1>


        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 512 512" 
          className="w-[250px] h-[250px] animate-bounce-slow fill-white mx-4"
        >
          <path d="M367.2 412.5L99.5 144.8c-22.4 31.4-35.5 69.8-35.5 111.2 0 106 86 192 192 192 41.5 0 79.9-13.1 111.2-35.5zm45.3-45.3c22.4-31.4 35.5-69.8 35.5-111.2 0-106-86-192-192-192-41.5 0-79.9 13.1-111.2 35.5L412.5 367.2zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/>
        </svg>

        <h1 className="text-[250px] font-bold animate-bounce-slow">4</h1>
      </div>

      <p className="text-3xl mt-4 animate-fadeIn text-center">Sorry, we don't have such a page.</p>


      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-30px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fly1 {
          0% { top: 10%; left: -20%; }
          50% { top: 40%; left: 60%; }
          100% { top: 10%; left: -20%; }
        }
        @keyframes fly2 {
          0% { top: 70%; left: 80%; }
          50% { top: 20%; left: 20%; }
          100% { top: 70%; left: 80%; }
        }

        .animate-bounce-slow { animation: bounce-slow 3s infinite; }
        .animate-pulse { animation: pulse 2s infinite; }
        .animate-fadeIn { animation: fadeIn 2s ease forwards; }
        .animate-fly1 { animation: fly1 10s infinite linear; }
        .animate-fly2 { animation: fly2 12s infinite linear; }
      `}</style>
    </div>
  )
}
