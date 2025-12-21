import { useState } from "react";

export default function Profil() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [avatar, setAvatar] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#05203C] flex items-center justify-center text-white">

      {!done ? (

        <div className="w-[360px] bg-[#0f0f0f] p-6 rounded-2xl">
          <h2 className="text-xl font-semibold text-center mb-5">
            Create Profile
          </h2>

          <input
            type="text"
            placeholder="Name"
            className="w-full mb-3 p-3 rounded-lg bg-black border border-gray-700"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Surname"
            className="w-full mb-4 p-3 rounded-lg bg-black border border-gray-700"
            onChange={(e) => setSurname(e.target.value)}
          />


          <label className="block mb-5 cursor-pointer text-center border border-dashed border-gray-600 rounded-xl p-4 hover:bg-[#111]">
            {avatar ? "Image selected ✅" : "Choose profile image"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImage}
            />
          </label>

          <button
            onClick={() => setDone(true)}
            className="w-full py-3 rounded-xl bg-white text-black font-semibold"
          >
            Done
          </button>
        </div>
      ) : (

        <div className="w-[360px] bg-[#0f0f0f] p-6 rounded-2xl text-center">
          <img
            src={avatar}
            className="w-28 h-28 mx-auto rounded-full border-4 border-white object-cover"
          />
          <h2 className="mt-4 text-xl font-semibold">
            {name} {surname}
          </h2>
        </div>
      )}

    </div>
  );
}