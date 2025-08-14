import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react"; // Lucide icon

export default function ZapierChatbotFloating() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://interfaces.zapier.com/assets/web-components/zapier-interfaces/zapier-interfaces.esm.js";
    script.type = "module";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white p-4 rounded-full shadow-lg z-50 transition-all duration-300 hover:scale-110"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chatbot Popup */}
      {isOpen && (
        <div
          className="fixed bottom-20 right-5 bg-white shadow-2xl rounded-lg overflow-hidden z-50"
          style={{
            width: "400px",
            height: "500px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <zapier-interfaces-chatbot-embed
            is-popup="false"
            chatbot-id="cme7bt12a001twuhbvm9dk6jv"
            width="400px"
            height="500px"
            style={{
              border: "none",
              display: "block",
              width: "100%",
              height: "100%",
            }}
          ></zapier-interfaces-chatbot-embed>
        </div>
      )}
    </>
  );
}
