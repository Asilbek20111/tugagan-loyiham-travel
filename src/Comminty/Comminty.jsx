import { useState, useEffect } from "react";
import { messager } from "../../public/json/json2";

export default function Explore() {
  const [users] = useState(messager);
  const [activeIndex, setActiveIndex] = useState(0);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);


  useEffect(() => {
    const storedMessages = JSON.parse(localStorage.getItem("chatMessages")) || {};
    setMessages(storedMessages);
  }, []);


  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = () => {
    if (!text.trim()) return;

    const newMessage = {
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => ({
      ...prev,
      [activeIndex]: [...(prev[activeIndex] || []), newMessage],
    }));

    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="w-full h-screen pt-[140px] bg-[#0D2242] flex text-white">


      <div className="w-[320px] bg-gray-700 p-3 overflow-y-auto">
        {users.map((user, index) => {
          const lastMessage = messages[index]?.slice(-1)[0]?.text || "";
          return (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex flex-col gap-1 p-2 mb-2 cursor-pointer rounded
                ${activeIndex === index ? "bg-gray-500" : "bg-gray-600"}`}
            >
              <div className="flex gap-4 items-center">
                <img
                  src={user.img}
                  alt={user.name}
                  className="w-[50px] h-[50px] rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <span className="font-semibold">{user.name}</span>
                  {lastMessage && (
                    <span className="text-gray-300 text-sm truncate max-w-[180px]">
                      {lastMessage}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>


      <div className="flex-1 flex flex-col">


        <div
          onClick={() => setIsModalOpen(true)}
          className="p-4 flex items-center gap-5 bg-[#091a33] text-xl font-semibold cursor-pointer hover:bg-[#0f254a]"
        >
          <img
            className="w-[55px] h-[55px] rounded-full border-[3px] border-blue-500 object-cover"
            src={users[activeIndex].img}
            alt={users[activeIndex].name}
          />
          {users[activeIndex].name}
        </div>

        <div className="shodi flex-1 p-4 overflow-y-auto space-y-2">
          {(messages[activeIndex] || []).map((msg, i) => (
            <div
              key={i}
              className="bg-blue-600 p-2 rounded max-w-[60%] ml-auto"
            >
              {msg.text}
              <span className="text-xs text-gray-200 ml-2">{msg.time}</span>
            </div>
          ))}
        </div>


        <div className="flex p-3 bg-[#091a33]">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-white"
            placeholder="Write a message..."
          />
          <button
            onclick={sendMessage}
            className="ml-3 bg-blue-600 px-4 py-2 rounded"
          >
            Send
          </button>
        </div>

      </div>


      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0D2242] rounded-xl p-6 w-[340px] text-center relative"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <img
              src={users[activeIndex].img}
              alt={users[activeIndex].name}
              className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-500 mb-4"
            />

            <h2 className="text-2xl font-semibold">
              {users[activeIndex].name}
            </h2>

            <p className="text-gray-400 mt-2">
              Travel Explorer • Community Member
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
