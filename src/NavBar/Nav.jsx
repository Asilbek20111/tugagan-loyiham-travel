import { useState } from "react";
import { Link } from "react-router-dom";
import Scroll from "../ScrollTop/Scroller";

export default function Nav() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSignInToggle = () => {
    if (showModal) return;
    setShowSignIn(!showSignIn);
    if (showSignUp) setShowSignUp(false);
  };

  const handleSignUpToggle = () => {
    if (showModal) return;
    setShowSignUp(!showSignUp);
    if (showSignIn) setShowSignIn(false);
  };

  return (
    <>
      <Scroll />
      <div className="fixed px-4 md:px-6 w-full h-[70px] text-white bg-[#05203c9e] flex items-center justify-between z-50">

        <div className="flex items-center gap-3 md:gap-4 font-medium">
          <img className="w-8 md:w-10 rounded-full" src="/Самолет на закате в небе.png" alt="Самолет" />
          <h1 className="text-lg md:text-xl font-bold">AiroLuxe</h1>
        </div>


        <div className="hidden md:flex w-[660px] justify-center items-center gap-1">
          <Link to="/" className="surhash">Home</Link>
          <Link to="/Explore" className="surhash">Explore</Link>
          <Link to="/Payments" className="surhash">Payments</Link>
          <Link to="/Book" className="surhash">Book Now</Link>
          <Link to="/Travel" className="surhash">Travel Guide</Link>
          <Link to="/our" className="surhash">Our Team</Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4">

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white text-lg"
            >
              ☰
            </button>
          </div>

          <Link to="/ichiga">
            <svg className="w-[55px] fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M96 128C60.7 128 32 156.7 32 192L32 256C32 264.8 39.4 271.7 47.7 274.6C66.5 281.1 80 299 80 320C80 341 66.5 358.9 47.7 365.4C39.4 368.3 32 375.2 32 384L32 448C32 483.3 60.7 512 96 512L544 512C579.3 512 608 483.3 608 448L608 384C608 375.2 600.6 368.3 592.3 365.4C573.5 358.9 560 341 560 320C560 299 573.5 281.1 592.3 274.6C600.6 271.7 608 264.8 608 256L608 192C608 156.7 579.3 128 544 128L96 128zM448 400L448 240L192 240L192 400L448 400zM144 224C144 206.3 158.3 192 176 192L464 192C481.7 192 496 206.3 496 224L496 416C496 433.7 481.7 448 464 448L176 448C158.3 448 144 433.7 144 416L144 224z" />
            </svg>
          </Link>

          <Link to="/map">
            <svg className="w-[55px] fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M119.7 263.7L150.6 294.6C156.6 300.6 164.7 304 173.2 304L194.7 304C203.2 304 211.3 307.4 217.3 313.4L246.6 342.7C252.6 348.7 256 356.8 256 365.3L256 402.8C256 411.3 259.4 419.4 265.4 425.4L278.7 438.7C284.7 444.7 288.1 452.8 288.1 461.3L288.1 480C288.1 497.7 302.4 512 320.1 512C337.8 512 352.1 497.7 352.1 480L352.1 477.3C352.1 468.8 355.5 460.7 361.5 454.7L406.8 409.4C412.8 403.4 416.2 395.3 416.2 386.8L416.2 352.1C416.2 334.4 401.9 320.1 384.2 320.1L301.5 320.1C293 320.1 284.9 316.7 278.9 310.7L262.9 294.7C258.7 290.5 256.3 284.7 256.3 278.7C256.3 266.2 266.4 256.1 278.9 256.1L313.6 256.1C326.1 256.1 336.2 246 336.2 233.5C336.2 227.5 333.8 221.7 329.6 217.5L309.9 197.8C306 194 304 189.1 304 184C304 178.9 306 174 309.7 170.3L327 153C332.8 147.2 336.1 139.3 336.1 131.1C336.1 123.9 333.7 117.4 329.7 112.2C326.5 112.1 323.3 112 320.1 112C224.7 112 144.4 176.2 119.8 263.7zM528 320C528 285.4 519.6 252.8 504.6 224.2C498.2 225.1 491.9 228.1 486.7 233.3L473.3 246.7C467.3 252.7 463.9 260.8 463.9 269.3L463.9 304C463.9 321.7 478.2 336 495.9 336L520 336C522.5 336 525 335.7 527.3 335.2C527.7 330.2 527.8 325.1 527.8 320zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320z" /></svg>
          </Link>

          <Link to="/sign-in">
            <button onClick={handleSignInToggle} className="w-[75px] md:w-[85px] h-[30px] md:h-[35px] text-white border hover:bg-[#041a31] rounded-2xl text-sm md:text-base">
              Sign-in
            </button>
          </Link>

          <Link to="/sign-up">
            <button onClick={handleSignUpToggle} className="w-[75px] md:w-[85px] h-[30px] md:h-[35px] text-white border hover:bg-[#041a31] rounded-2xl text-sm md:text-base">
              Sign-up
            </button>
          </Link>

          <Link to="/profil" className="w-[45px] h-[45px] border-[2px] flex justify-center items-center rounded-full">
            <svg className="fill-white w-[20px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
              <path d="M144 128a80 80 0 1 1 160 0 80 80 0 1 1 -160 0zm208 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0zM48 480c0-70.7 57.3-128 128-128l96 0c70.7 0 128 57.3 128 128l0 8c0 13.3 10.7 24 24 24s24-10.7 24-24l0-8c0-97.2-78.8-176-176-176l-96 0C78.8 304 0 382.8 0 480l0 8c0 13.3 10.7 24 24 24s24-10.7 24-24l0-8z" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`fixed top-0 left-0 h-screen w-[280px] bg-white shadow-lg z-40 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Menu</h2>
          <ul className="flex flex-col gap-3">
            <Link to="/" className="surhash">Home</Link>
            <Link to="/Explore" className="surhash">Explore</Link>
            <Link to="/Book" className="surhash">Book Now</Link>
            <Link to="/Travel" className="surhash">Travel Guide</Link>
            <Link to="/our" className="surhash">Our Team</Link>
          </ul>
        </div>

      </div>
      <Link to={"/node"}>
        <div className="fixed top-[750px] right-[80px] z-50">
          <svg className=" fill-[#00e1ff] fixed top-[750px] w-[45px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
            <path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z" /></svg>
        </div>
      </Link>
      {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"></div>}
    </>
  );
}
