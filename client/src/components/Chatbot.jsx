import { useEffect } from "react";
import "./chatbot.css"; // আপনার CSS আলাদা ফাইলে রাখুন

export default function Chatbot() {
  useEffect(() => {
    // n8n chat load
    import(
      "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js"
    ).then(({ createChat }) => {
      let chatInstance;

      setTimeout(() => {
        chatInstance = createChat({
          webhookUrl:
            "https://dtrconsultationanz.app.n8n.cloud/webhook/6e1fc8fa-b79b-4bba-9b8b-066b2560964c/chat",
          target: "#n8n-chat",
          mode: "window",
          showWelcomeScreen: false,
          loadPreviousSession: true,
          defaultLanguage: "en",
          initialMessages: [
            "Hello! 👋",
            "I'm Alex from DTR Consultation. How can I assist you with your consultation needs today?",
          ],
          i18n: {
            en: {
              title: "DTR Consultation - Your Expert Guide",
              subtitle: "",
              footer: "DTR Consultation",
              getStarted: "Chat with Alex",
              inputPlaceholder: "Ask Alex about our services...",
            },
          },
          metadata: {
            company: "DTR Consultation",
            agent: "Alex",
            location: "Australia",
          },
          enableStreaming: false,
          allowFileUploads: false,
        });
      }, 1000);

      // popup show
      setTimeout(() => {
        showVectorPopup();
        startPopupCycle();
      }, 2500);

      function startPopupCycle() {
        setInterval(() => {
          const popup = document.getElementById("vectorPopup");
          const chatWindow = document.querySelector(
            ".n8n-chat-window:not([style*='display: none'])",
          );

          if (!chatWindow && popup && !popup.classList.contains("show")) {
            showVectorPopup();
          }
        }, 120000);
      }

      function showVectorPopup() {
        const popup = document.getElementById("vectorPopup");
        if (popup) {
          popup.classList.add("show", "slide-in");

          setTimeout(() => {
            if (popup.classList.contains("show")) {
              popup.style.transform = "translateX(-100%) scale(0.9)";
              popup.style.opacity = "0";
              setTimeout(() => {
                popup.classList.remove("show");
              }, 300);
            }
          }, 10000);
        }
      }

      window.openChat = function () {
        const popup = document.getElementById("vectorPopup");
        if (popup) {
          popup.style.transform = "translateX(-100%) scale(0.9)";
          popup.style.opacity = "0";
          setTimeout(() => {
            popup.classList.remove("show");
          }, 300);
        }

        setTimeout(() => {
          const chatToggle = document.querySelector(
            ".n8n-chat .chat-toggle, [data-testid='chat-toggle'], .chat-widget-toggle",
          );
          if (chatToggle) chatToggle.click();
        }, 400);
      };

      window.closePopup = function () {
        const popup = document.getElementById("vectorPopup");
        if (popup) {
          popup.style.transform = "translateX(-100%) scale(0.8)";
          popup.style.opacity = "0";
          setTimeout(() => {
            popup.classList.remove("show");
          }, 300);
        }
      };
    });
  }, []);

  return (
    <>
      <div id="n8n-chat"></div>

      {/* Vector Popup */}
      <div className="vector-popup" id="vectorPopup">
        <button className="close-popup" onClick={() => window.closePopup()}>
          ×
        </button>

        <div className="popup-header">
          <div className="avatar-container">
            <div className="logo-container">
              <div
                style={{ color: "var(--primary-green)", fontWeight: "bold" }}
              >
                DTR
              </div>
            </div>
            <div className="avatar-wave">👋</div>
          </div>

          <div>
            <div style={{ fontWeight: 600, fontSize: "16px" }}>
              Hi! I'm Alex
            </div>
            <div style={{ fontSize: "11px", opacity: 0.9 }}>
              DTR Consultation Expert
            </div>
          </div>
        </div>

        <div className="popup-content">
          <div className="popup-title">
            Need assistance with your consultation?
          </div>
          <div className="popup-subtitle">
            I can help you with Australian visa and education services
          </div>

          {/* Services */}
          <div className="services-grid">
            <div className="service-item">
              <span className="service-icon">🎓</span>
              <div className="service-title">Student Visas</div>
            </div>
            <div className="service-item">
              <span className="service-icon">💼</span>
              <div className="service-title">Work Visas</div>
            </div>
            <div className="service-item">
              <span className="service-icon">📅</span>
              <div className="service-title">Book Appointment</div>
            </div>
            <div className="service-item">
              <span className="service-icon">⚖️</span>
              <div className="service-title">Lawyer Support</div>
            </div>
          </div>

          {/* Features */}
          <div className="features-list">
            <h4>🚀 What I can help with:</h4>
            <ul>
              <li>Course & university guidance</li>
              <li>Visa eligibility assessment</li>
              <li>PR pathway advice</li>
              <li>Appointment scheduling</li>
              <li>Document requirements</li>
              <li>Connect you with specialists</li>
            </ul>
          </div>

          <button className="chat-button" onClick={() => window.openChat()}>
            <span className="chat-icon">💬</span> Start Chat with Alex
          </button>
        </div>
      </div>
    </>
  );
}
