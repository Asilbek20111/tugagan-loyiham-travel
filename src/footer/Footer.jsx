import Images from "../assets/photo_2025-11-26_17-54-02.jpg"

export default function Footer() {
  return (
   
      <footer className="bg-[#05203C] text-white py-10 mt-20">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* About */}
            <div>
              <h2 className="text-xl font-bold mb-4">About Us</h2>
              <p className="text-gray-300">
                We create awesome web experiences and provide amazing solutions for your business.
              </p>
              <img className=" w-[90px] mt-[10px] rounded-[100%]" src={Images} alt="" />
            </div>

            {/* Links */}
            <div>
              <h2 className="text-xl font-bold mb-4">Quick Links</h2>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h2 className="text-xl font-bold mb-4">Follow Us</h2>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-yellow-400 transition-colors">Facebook</a>
                <a href="#" className="hover:text-yellow-400 transition-colors">Twitter</a>
                <a href="#" className="hover:text-yellow-400 transition-colors">Instagram</a>
                <a href="#" className="hover:text-yellow-400 transition-colors">LinkedIn</a>
              </div>
            </div>

          </div>

          <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Your Company. All rights reserved.
          </div>
        </div>
      </footer>


   
  )
}
