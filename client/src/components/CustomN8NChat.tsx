import { useEffect, useState, useRef } from "react";
import { createChat } from "@n8n/chat";

export default function CustomN8NChat() {
  const [isPopupShown, setIsPopupShown] = useState(false);
  const chatInitialized = useRef(false);
  const chatInstance = useRef<any>(null);

  useEffect(() => {
    // Add custom styles
    const style = document.createElement("style");
    style.textContent = `
      :root {
        --chat--color-primary: #2563eb;
        --chat--color-primary-shade-50: #1d4ed8;
        --chat--color-primary-shade-100: #1e40af;
        --chat--color-secondary: #10b981;
        --chat--color-secondary-shade-50: #059669;
        --chat--header--background: #1f2937;
        --chat--header-height: 50px;
        --chat--header--padding: 8px 16px;
      }

      /* Vector Popup Assistant */
      .vector-popup {
        position: fixed;
        bottom: 120px;
        right: 20px;
        width: 380px;
        background: #ffffff;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        border: 1px solid rgba(37, 99, 235, 0.1);
        z-index: 1000;
        transform: translateY(20px) scale(0.9);
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        overflow: hidden;
        max-height: 500px;
      }

      .vector-popup.show {
        transform: translateY(0) scale(1);
        opacity: 1;
      }

      .vector-popup::before {
        content: '';
        position: absolute;
        bottom: -10px;
        right: 45px;
        width: 0;
        height: 0;
        border-left: 10px solid transparent;
        border-right: 10px solid transparent;
        border-top: 10px solid #ffffff;
        filter: drop-shadow(0 3px 3px rgba(0, 0, 0, 0.1));
      }

      .popup-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 16px 20px;
        color: white;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .avatar-container {
        position: relative;
        width: 50px;
        height: 50px;
      }

      .avatar-svg {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: #ffffff;
        padding: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }

      .avatar-wave {
        position: absolute;
        top: -5px;
        right: -5px;
        font-size: 20px;
        animation: wave-gesture 2s ease-in-out infinite;
      }

      .popup-content {
        padding: 20px;
      }

      .popup-title {
        font-size: 18px;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 8px;
        text-align: center;
      }

      .popup-subtitle {
        font-size: 13px;
        color: #6b7280;
        margin-bottom: 16px;
        text-align: center;
        line-height: 1.4;
      }

      .services-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin-bottom: 16px;
      }

      .service-item {
        background: #f8fafc;
        padding: 12px;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        text-align: center;
        transition: all 0.2s ease;
      }

      .service-item:hover {
        background: #f1f5f9;
        border-color: #2563eb;
        transform: translateY(-1px);
      }

      .service-icon {
        font-size: 20px;
        margin-bottom: 4px;
        display: block;
      }

      .service-title {
        font-size: 11px;
        font-weight: 600;
        color: #374151;
        line-height: 1.2;
      }

      .features-list {
        background: #f8fafc;
        padding: 12px;
        border-radius: 12px;
        margin-bottom: 16px;
        border-left: 3px solid #2563eb;
      }

      .features-list h4 {
        font-size: 12px;
        font-weight: 600;
        color: #1f2937;
        margin: 0 0 8px 0;
      }

      .features-list ul {
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 11px;
        color: #4b5563;
      }

      .features-list li {
        padding: 2px 0;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .features-list li::before {
        content: '✓';
        color: #10b981;
        font-weight: bold;
        font-size: 10px;
      }

      .chat-button {
        background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 25px;
        font-weight: 600;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        width: 100%;
        position: relative;
        overflow: hidden;
      }

      .chat-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
      }

      .chat-button::before {
        content: '';
        position: absolute;
        top: 50%;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transform: translateY(-50%);
        animation: shimmer 2s infinite;
      }

      .chat-icon {
        display: inline-block;
        margin-right: 8px;
        animation: bounce-icon 2s ease-in-out infinite;
      }

      .close-popup {
        position: absolute;
        top: 12px;
        right: 16px;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }

      .close-popup:hover {
        background: rgba(255, 255, 255, 0.3);
        transform: scale(1.1);
      }

      /* Chat Toggle Styling */
      .n8n-chat .chat-toggle,
      [data-testid="chat-toggle"],
      .chat-widget-toggle {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
        border: 3px solid #ffffff !important;
        box-shadow: 0 8px 32px rgba(102, 126, 234, 0.3) !important;
        width: 70px !important;
        height: 70px !important;
        border-radius: 50% !important;
        position: relative !important;
        overflow: hidden !important;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .n8n-chat .chat-toggle::after,
      [data-testid="chat-toggle"]::after,
      .chat-widget-toggle::after {
        content: '👨‍💼' !important;
        position: absolute !important;
        top: 50% !important;
        left: 50% !important;
        transform: translate(-50%, -50%) !important;
        font-size: 28px !important;
        z-index: 2 !important;
      }

      /* Animations */
      @keyframes wave-gesture {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(20deg); }
        75% { transform: rotate(-20deg); }
      }

      @keyframes bounce-icon {
        0%, 100% { 
          transform: translateY(0px) scale(1);
        }
        50% { 
          transform: translateY(-3px) scale(1.1);
        }
      }

      @keyframes shimmer {
        0% { left: -100%; }
        100% { left: 100%; }
      }

      @keyframes slide-in {
        from {
          transform: translateX(100%) scale(0.8);
          opacity: 0;
        }
        to {
          transform: translateX(0) scale(1);
          opacity: 1;
        }
      }

      .vector-popup.slide-in {
        animation: slide-in 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* Compact chat header */
      .n8n-chat .chat-header,
      .n8n-chat [data-testid="chat-header"],
      .chat-window-header {
        height: 50px !important;
        padding: 8px 16px !important;
        min-height: 50px !important;
      }

      .n8n-chat .chat-title,
      .n8n-chat h1,
      .n8n-chat h2 {
        font-size: 16px !important;
        font-weight: 600 !important;
        margin: 0 !important;
        line-height: 1.2 !important;
      }

      .n8n-chat .chat-subtitle,
      .n8n-chat .subtitle {
        font-size: 11px !important;
        font-weight: 400 !important;
        margin: 2px 0 0 0 !important;
        opacity: 0.8 !important;
        line-height: 1.2 !important;
      }
      /* Mobile Responsive Styling */
      @media (max-width: 640px) {
        /* n8n chat window */
        .n8n-chat .chat-window,
        .n8n-chat [data-testid="chat-window"],
        .chat-window {
          width: 80% !important;   /* ছোট করলাম */
          height: 70% !important;  /* লম্বাও কমানো হলো */
          bottom: 80px !important; /* toggle button এর সাথে overlap না করে */
          right: 10px !important;
          left:10px !important;
          border-radius: 16px !important;
        }

        /* chat header compact */
        .n8n-chat .chat-header,
        .chat-window-header {
          height: 35px !important;
          padding: 6px 12px !important;
        }

        /* chat input ছোট */
        .n8n-chat .chat-input,
        .n8n-chat [data-testid="chat-input"] {
          font-size: 14px !important;
          padding: 8px 12px !important;
        }
      }

    `;
    document.head.appendChild(style);

    // Prevent duplicate initialization
    if (chatInitialized.current) return;
    chatInitialized.current = true;

    // Initialize n8n chat
    setTimeout(() => {
      if (chatInstance.current) return; // Additional guard
      
      const instance = createChat({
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
            title: "",
            subtitle: "DTR Expert",
            footer: "DTR Consultation",
            getStarted: "Chat with Alex",
            inputPlaceholder: "Ask Alex about our services...",
            closeButtonTooltip: "Close chat",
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
      
      chatInstance.current = instance;

      // Hide the default chat toggle initially and add pointer-events management
      setTimeout(() => {
        const defaultToggle = document.querySelector(
          '.n8n-chat button, [data-testid="chat-toggle"]',
        );
        if (defaultToggle) {
          (defaultToggle as HTMLElement).style.display = "none";
        }
        
        // Add pointer-events management for mobile click fix
        const chatContainer = document.querySelector('.n8n-chat');
        if (chatContainer) {
          (chatContainer as HTMLElement).style.pointerEvents = 'none';
          // Only enable pointer events on the toggle button
          const toggleBtn = chatContainer.querySelector('[data-testid="chat-toggle"]');
          if (toggleBtn) {
            (toggleBtn as HTMLElement).style.pointerEvents = 'auto';
          }
        }
      }, 500);
    }, 1000);

    // Cleanup function
    return () => {
      if (chatInstance.current && typeof chatInstance.current.unmount === 'function') {
        chatInstance.current.unmount();
      } else if (chatInstance.current && typeof chatInstance.current.destroy === 'function') {
        chatInstance.current.destroy();
      }
      chatInitialized.current = false;
      chatInstance.current = null;
    };

    // Show the vector popup after page loads
    setTimeout(() => {
      //showVectorPopup();
    }, 2500);

    const showVectorPopup = () => {
      if (!isPopupShown) {
        const popup = document.getElementById("vectorPopup");
        if (popup) {
          popup.classList.add("show", "slide-in");
          setIsPopupShown(true);

          // Auto-hide after 8 seconds if no interaction
          setTimeout(() => {
            if (popup.classList.contains("show")) {
              popup.style.visibility = "hidden";
              popup.style.transform = "translateY(10px) scale(0.95)";
              popup.style.opacity = "0.8";

              // Add gentle pulse to get attention
              setInterval(() => {
                if (popup.classList.contains("show")) {
                  popup.style.transform = "translateY(0) scale(1.02)";
                  setTimeout(() => {
                    popup.style.transform = "translateY(0) scale(1)";
                  }, 200);
                }
              }, 4000);
            }
          }, 8000);
        }
      }
    };

    const hideVectorPopup = () => {
      const popup = document.getElementById("vectorPopup");
      if (popup) {
        popup.classList.remove("show", "slide-in");
        setIsPopupShown(false);
      }
    };

    // Global functions
    (window as any).openChat = function () {
      const popup = document.getElementById("vectorPopup");
      const defaultToggle = document.querySelector(
        '.n8n-chat button, [data-testid="chat-toggle"]',
      );

      // Hide popup with animation
      if (popup) {
        popup.style.transform = "translateY(20px) scale(0.9)";
        popup.style.opacity = "0";
        setTimeout(() => {
          popup.classList.remove("show");
        }, 300);
      }

      // Show and click the chat toggle
      if (defaultToggle) {
        (defaultToggle as HTMLElement).style.display = "block";
        setTimeout(() => {
          (defaultToggle as HTMLElement).click();
        }, 100);
      }
    };

    (window as any).closePopup = function () {
      const popup = document.getElementById("vectorPopup");
      if (popup) {
        popup.style.transform = "translateX(100%) scale(0.8)";
        popup.style.opacity = "0";
        setTimeout(() => {
          popup.classList.remove("show");

          // Show regular chat toggle
          const defaultToggle = document.querySelector(
            '.n8n-chat button, [data-testid="chat-toggle"]',
          );
          if (defaultToggle) {
            (defaultToggle as HTMLElement).style.display = "block";
          }
        }, 300);
      }
    };

    // Show popup again when user hovers over bottom right corner
    const handleMouseMove = (e: MouseEvent) => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // Check if mouse is in bottom right corner
      if (e.clientX > windowWidth - 100 && e.clientY > windowHeight - 100) {
        const popup = document.getElementById("vectorPopup");
        if (popup && !popup.classList.contains("show") && isPopupShown) {
          setTimeout(() => {
            if (
              !document.querySelector(
                '.n8n-chat-window:not([style*="display: none"])',
              )
            ) {
              showVectorPopup();
            }
          }, 1000);
        }
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      if (chatInstance) {
        const container = document.querySelector("#n8n-chat");
        if (container) container.innerHTML = "";
      }
    };
  }, [isPopupShown]);

  return (
    <>
      <div id="n8n-chat"></div>

      {/* Vector Popup Assistant */}
      <div className="vector-popup" id="vectorPopup">
        <button
          className="close-popup"
          onClick={() => hideVectorPopup()}
        >
          ×
        </button>

        <div className="popup-header">
          <div className="avatar-container">
            {/* SVG Avatar */}
            <svg
              className="avatar-svg"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Head */}
              <circle cx="50" cy="35" r="18" fill="#fdbcb4" />

              {/* Hair */}
              <path
                d="M32 25 C32 15, 68 15, 68 25 C68 20, 65 18, 60 20 C55 15, 45 15, 40 20 C35 18, 32 20, 32 25"
                fill="#8B4513"
              />

              {/* Eyes */}
              <circle cx="44" cy="32" r="2" fill="#2D3748" />
              <circle cx="56" cy="32" r="2" fill="#2D3748" />

              {/* Smile */}
              <path
                d="M45 38 Q50 42, 55 38"
                stroke="#2D3748"
                strokeWidth="1.5"
                fill="none"
              />

              {/* Body/Suit */}
              <rect
                x="35"
                y="50"
                width="30"
                height="35"
                rx="5"
                fill="#2563eb"
              />

              {/* Tie */}
              <polygon points="48,55 52,55 51,70 49,70" fill="#dc2626" />

              {/* Arms */}
              <circle cx="30" cy="60" r="8" fill="#fdbcb4" />
              <circle cx="70" cy="60" r="8" fill="#fdbcb4" />
            </svg>

            {/* Waving hand */}
            <div className="avatar-wave">👋</div>
          </div>

          <div>
            <div style={{ fontWeight: 600, fontSize: "18px" }}>
              Hi! I'm Alex
            </div>
            <div style={{ fontSize: "12px", opacity: 0.9 }}>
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

          {/* Services Grid */}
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

          {/* Key Features */}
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

          <button
            className="chat-button"
            onClick={() => (window as any).openChat()}
          >
            <span className="chat-icon">💬</span>Start Chat with Alex
          </button>
        </div>
      </div>
    </>
  );
}
