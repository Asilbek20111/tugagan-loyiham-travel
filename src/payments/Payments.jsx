import { useState } from "react";

export default function Sign_in() {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);
  const [svgRotated, setSvgRotated] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const BOT_CHEK_ID = "8448000513";
  const BOT_TOKEN = "8530481998:AAG0G5TZ4qmQMasLHVPWwi1qi0R-pI94HQk";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name required";
    if (!form.surname.trim()) newErrors.surname = "Surname required";
    if (!form.email.trim()) newErrors.email = "Email required";
    if (!form.password.trim()) newErrors.password = "Password required";
    if (!agreed) newErrors.agreed = "You must agree";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const text = `
👋 Yangi foydalanuvchi:

✅ ismi: ${form.name}
✅ Familiyasi: ${form.surname}
✅ email: ${form.email}
✅ paroli: ${form.password}
`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: BOT_CHEK_ID,
          text,
        }),
      });

      setForm({
        name: "",
        surname: "",
        email: "",
        password: "",
      });
      setAgreed(false);
      setErrors({});
    } catch (err) {
      console.log("sizda xatolik bor", err);
    }
  };

  const toggleTerms = () => {
    setSvgRotated(!svgRotated);
    setShowTerms(!showTerms);
  };

  const inputStyle = (field) =>
    `text-black w-[350px] sm:w-full h-[35px] p-[5px] bg-white rounded-md border-2 ${
      errors[field] ? "border-red-500" : "border-transparent"
    }`;

  return (
    <div
      id="sign"
      className="text-white flex items-end justify-center 
                 h-[60vh] sm:h-[40vh] bg-cover bg-center p-6"
      style={{ backgroundImage: "url('/path/to/your/image.jpg')" }}
    >
      <div className="w-full max-w-[800px] p-6 bg-[#1f1f1fd4] rounded-3xl">
        <div className="flex flex-col md:flex-row md:justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="mb-1">User Name</h1>
            <input
              name="name"
              placeholder="Enter your Name"
              value={form.name}
              onChange={handleChange}
              className={inputStyle("name")}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}

            <h1 className="mt-3 mb-1">User Surname</h1>
            <input
              name="surname"
              placeholder="Enter your Surname"
              value={form.surname}
              onChange={handleChange}
              className={inputStyle("surname")}
            />
            {errors.surname && (
              <p className="text-red-500 text-sm">{errors.surname}</p>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="mb-1">Email</h1>
            <input
              name="email"
              placeholder="Enter your Email"
              value={form.email}
              onChange={handleChange}
              className={inputStyle("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}

            <h1 className="mt-3 mb-1">Password</h1>
            <input
              name="password"
              type="password"
              placeholder="Enter your Password"
              value={form.password}
              onChange={handleChange}
              className={inputStyle("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </div>
        </div>

        {/* Checkbox and Terms */}
        <div className="flex items-center gap-3 mt-4">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              setErrors({ ...errors, agreed: "" });
            }}
            className="w-[15px] h-[15px] accent-pink-500"
          />
          <p>I agree</p>

          <svg
            onClick={toggleTerms}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 512"
            className={`w-[10px] fill-white transition-transform duration-300 cursor-pointer ${
              svgRotated ? "rotate-180" : ""
            }`}
          >
            <path d="M247.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L179.2 256 41.9 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z" />
          </svg>
        </div>

        {showTerms && (
          <div className="mt-2 p-2 bg-gray-800 rounded-md text-white text-sm">
            Our contract:
            <br />- no lying or cheating
            <br />- prices must have a buyer's ID card
          </div>
        )}
        {errors.agreed && <p className="text-red-500 mt-2">{errors.agreed}</p>}

        {/* Submit Button */}
        <button
          className={`w-[95px] h-[50px] block mt-3 text-white rounded-2xl m-auto 
            ${agreed ? "bg-pink-500" : "bg-[#9CA3AF] cursor-not-allowed"}`}
          onClick={handleSubmit}
          disabled={!agreed}
        >
          Login
        </button>
      </div>
    </div>
  );
}
