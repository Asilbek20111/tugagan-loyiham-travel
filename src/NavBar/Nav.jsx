import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import ScrollTop from "../ScrollTop/Scroller";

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
    <ScrollTop/>
      <div className="fixed px-4 md:px-6 w-full h-[70px] text-white bg-[#05203c9e] flex items-center justify-between z-50">
        <div className="flex items-center gap-3 md:gap-4 font-medium">
          <img className="w-8 md:w-10 rounded-full" src="/Самолет на закате в небе.png" alt="Самолет" />
          <h1 className="text-lg md:text-xl font-bold">AiroLuxe</h1>
        </div>

        <div className="hidden md:flex w-[760px] justify-center items-center gap-4 lg:gap-6">
          <Link to="/" className="surhash">Home          </Link>
          <Link to="/Explore" className="surhash">Explore</Link>
          <Link to="/Payments" className="surhash">Payments</Link>
          <Link to="/Book" className="surhash">Book Now  </Link>
          <Link to="/Travel" className="surhash">Travel Guide</Link>
          <Link to="/Community" className="surhash">Community</Link>
          <Link to="/our" className="surhash">our team</Link>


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
          <div className=" flex">
            <div>
              <img className="w-[30px] rounded-full" src="https://previews.123rf.com/images/aiart30/aiart302303/aiart30230309709/201121720-uzbekistan-flag-icon-on-a-white-background-vector-illustration.jpg" alt="" />
            </div>
            <div>
              <img className="w-[30px] rounded-full" src="https://media.istockphoto.com/id/2162557789/vector/american-flag-in-circular-shape-on-transparent-background.jpg?s=612x612&w=0&k=20&c=IEtHUgET2oQq4pcn5CpUKIF4jILjeHD62HLKn6bTTdo=" alt="" />
            </div>
          </div>
          <Link to={"/ichiga"}>
            <svg className=" w-[55px] fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M96 128C60.7 128 32 156.7 32 192L32 256C32 264.8 39.4 271.7 47.7 274.6C66.5 281.1 80 299 80 320C80 341 66.5 358.9 47.7 365.4C39.4 368.3 32 375.2 32 384L32 448C32 483.3 60.7 512 96 512L544 512C579.3 512 608 483.3 608 448L608 384C608 375.2 600.6 368.3 592.3 365.4C573.5 358.9 560 341 560 320C560 299 573.5 281.1 592.3 274.6C600.6 271.7 608 264.8 608 256L608 192C608 156.7 579.3 128 544 128L96 128zM448 400L448 240L192 240L192 400L448 400zM144 224C144 206.3 158.3 192 176 192L464 192C481.7 192 496 206.3 496 224L496 416C496 433.7 481.7 448 464 448L176 448C158.3 448 144 433.7 144 416L144 224z" /></svg>
          </Link>
          <Link to="/map">
            <svg className="fill-white w-[35px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M351.9 280l-190.9 0c2.9 64.5 17.2 123.9 37.5 167.4 11.4 24.5 23.7 41.8 35.1 52.4 11.2 10.5 18.9 12.2 22.9 12.2s11.7-1.7 22.9-12.2c11.4-10.6 23.7-28 35.1-52.4 20.3-43.5 34.6-102.9 37.5-167.4zM160.9 232l190.9 0C349 167.5 334.7 108.1 314.4 64.6 303 40.2 290.7 22.8 279.3 12.2 268.1 1.7 260.4 0 256.4 0s-11.7 1.7-22.9 12.2c-11.4 10.6-23.7 28-35.1 52.4-20.3 43.5-34.6 102.9-37.5 167.4zm-48 0C116.4 146.4 138.5 66.9 170.8 14.7 78.7 47.3 10.9 131.2 1.5 232l111.4 0zM1.5 280c9.4 100.8 77.2 184.7 169.3 217.3-32.3-52.2-54.4-131.7-57.9-217.3L1.5 280zm398.4 0c-3.5 85.6-25.6 165.1-57.9 217.3 92.1-32.7 159.9-116.5 169.3-217.3l-111.4 0zm111.4-48C501.9 131.2 434.1 47.3 342 14.7 374.3 66.9 396.4 146.4 399.9 232l111.4 0z" /></svg>
          </Link>
          <Link to="/sign-in">
            <button onClick={handleSignInToggle} className="w-[75px] md:w-[85px] h-[30px] md:h-[35px] text-white border hover:bg-[#041a31] rounded-2xl text-sm md:text-base">Sign-in</button>
          </Link>
          <Link to="/sign-up">
            <button onClick={handleSignUpToggle} className="w-[75px] md:w-[85px] h-[30px] md:h-[35px] text-white border hover:bg-[#041a31] rounded-2xl text-sm md:text-base">Sign-up</button>
          </Link>
          <Link to={"/profil"} tabIndex={caches - Node} className=" w-[45px] h-[45px] border-[2px] flex justify-center items-center rounded-full">
            <svg className="fill-white w-[20px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M144 128a80 80 0 1 1 160 0 80 80 0 1 1 -160 0zm208 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0zM48 480c0-70.7 57.3-128 128-128l96 0c70.7 0 128 57.3 128 128l0 8c0 13.3 10.7 24 24 24s24-10.7 24-24l0-8c0-97.2-78.8-176-176-176l-96 0C78.8 304 0 382.8 0 480l0 8c0 13.3 10.7 24 24 24s24-10.7 24-24l0-8z" /></svg>
          </Link>

        </div>

      </div>




      <div className={`fixed top-0 left-0 h-screen w-[280px] bg-white shadow-lg z-40 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Menu</h2>
          <ul className="flex flex-col gap-3">
            <Link to="/" className="surhash">Home</Link>
            <Link to="/Explore" className="surhash">Explore</Link>
            <Link to="/Book" className="surhash">Book Now</Link>
            <Link to="/Travel" className="surhash">Travel Guide</Link>
            <Link to="/Community" className="surhash">Community</Link>
          </ul>
        </div>
      </div>
      {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"></div>}



      {showModal && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setShowModal(false)}></div>
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-[500px] md:w-[600px] h-[450px] bg-[rgba(26,26,26,0.5)] text-white p-6 rounded-lg z-50"></div>
        </>
      )}
      <Link to={"/node"}>
        <div>
          <svg className=" fill-[#00e1ff] fixed right-9 top-[750px] w-[45px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z" /></svg>
        </div>
      </Link>


      <Outlet />
    </>
  );
}
