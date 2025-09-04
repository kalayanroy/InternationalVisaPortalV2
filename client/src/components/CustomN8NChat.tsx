import { useEffect, useState, useCallback } from "react";
import { createChat } from "@n8n/chat";

export default function CustomN8NChat() {
  const [isPopupShown, setIsPopupShown] = useState(false);

  const showVectorPopup = useCallback(() => {
    const popup = document.getElementById('vectorPopup');
    if (popup && !popup.classList.contains('show')) {
      console.log('Showing Alex popup!');
      popup.classList.add('show', 'slide-in');
      setIsPopupShown(true);
      
      // Auto-hide after 8 seconds if no interaction
      setTimeout(() => {
        if (popup.classList.contains('show')) {
          popup.style.transform = 'translateY(10px) scale(0.95)';
          popup.style.opacity = '0.8';
          
          // Add gentle pulse to get attention
          const pulseInterval = setInterval(() => {
            if (popup.classList.contains('show')) {
              popup.style.transform = 'translateY(0) scale(1.02)';
              setTimeout(() => {
                popup.style.transform = 'translateY(0) scale(1)';
              }, 200);
            } else {
              clearInterval(pulseInterval);
            }
          }, 4000);
        }
      }, 8000);
    }
  }, []);

  const openChat = useCallback(() => {
    const popup = document.getElementById('vectorPopup');
    if (popup) {
      popup.classList.remove('show');
    }
    setIsPopupShown(false);
    
    const chatToggle = document.querySelector('.n8n-chat button, [data-testid="chat-toggle"]') as HTMLElement;
    if (chatToggle) {
      chatToggle.style.display = 'block';
      chatToggle.click();
    }
  }, []);

  const hidePopup = useCallback(() => {
    const popup = document.getElementById('vectorPopup');
    if (popup) {
      popup.classList.remove('show');
    }
    setIsPopupShown(false);
  }, []);

  useEffect(() => {
    // Add custom styles
    const style = document.createElement('style');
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
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
        border: 1px solid rgba(37, 99, 235, 0.2);
        z-index: 99999;
        transform: translateY(20px) scale(0.9);
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        overflow: hidden;
        max-height: 500px;
        pointer-events: none;
      }

      .vector-popup.show {
        pointer-events: all;
        transform: translateY(0) scale(1);
        opacity: 1;
      }

      .popup-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 16px 20px;
        color: white;
        display: flex;
        align-items: center;
        gap: 12px;
        position: relative;
      }

      .popup-avatar {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: linear-gradient(135deg, #3b82f6, #1e40af);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        position: relative;
        overflow: visible;
        box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
      }

      .avatar-wave {
        position: absolute;
        top: -8px;
        right: -8px;
        font-size: 20px;
        animation: wave-gesture 2s infinite ease-in-out;
      }

      .popup-content {
        padding: 20px;
      }

      .popup-title {
        font-size: 16px;
        font-weight: 600;
        color: #1f2937;
        margin-bottom: 8px;
      }

      .popup-subtitle {
        font-size: 13px;
        color: #6b7280;
        margin-bottom: 16px;
        line-height: 1.4;
      }

      .services-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-bottom: 16px;
      }

      .service-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        transition: all 0.2s ease;
      }

      .service-item:hover {
        background: #e0f2fe;
        border-color: #0369a1;
        transform: translateY(-1px);
      }

      .service-icon {
        font-size: 16px;
      }

      .service-title {
        font-size: 11px;
        font-weight: 500;
        color: #374151;
      }

      .features-list {
        background: #f8fafc;
        border-radius: 12px;
        padding: 16px;
        margin-bottom: 16px;
      }

      .features-list h4 {
        font-size: 13px;
        font-weight: 600;
        color: #1f2937;
        margin: 0 0 8px 0;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .features-list ul {
        margin: 0;
        padding-left: 16px;
        font-size: 11px;
        color: #4b5563;
      }

      .features-list li {
        margin-bottom: 4px;
        line-height: 1.3;
      }

      .chat-button {
        width: 100%;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        border: none;
        border-radius: 12px;
        padding: 14px 20px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
      }

      .chat-button::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        transition: left 0.6s;
      }

      .chat-button:hover::before {
        left: 100%;
      }

      .chat-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
      }

      .chat-button:active {
        transform: translateY(0);
      }

      .chat-icon {
        font-size: 16px;
        animation: bounce-icon 2s infinite ease-in-out;
      }

      .close-popup {
        position: absolute;
        top: 12px;
        right: 12px;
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
    `;
    document.head.appendChild(style);

    // Initialize n8n chat
    const initTimer = setTimeout(() => {
      try {
        createChat({
          webhookUrl: 'https://dtrconsultationanz.app.n8n.cloud/webhook/6e1fc8fa-b79b-4bba-9b8b-066b2560964c/chat',
          target: '#n8n-chat',
          mode: 'window',
          showWelcomeScreen: false,
          loadPreviousSession: true,
          defaultLanguage: 'en',
          initialMessages: [
            'Hello! 👋',
            "I'm Alex from DTR Consultation. How can I assist you with your consultation needs today?"
          ],
          i18n: {
            en: {
              title: 'Alex',
              subtitle: 'DTR Expert',
              footer: 'DTR Consultation',
              getStarted: 'Chat with Alex',
              inputPlaceholder: 'Ask Alex about our services...'
            }
          },
          metadata: {
            company: 'DTR Consultation',
            agent: 'Alex',
            location: 'Australia'
          },
          enableStreaming: false,
          allowFileUploads: false
        });

        // Hide the default chat toggle initially
        setTimeout(() => {
          const defaultToggle = document.querySelector('.n8n-chat button, [data-testid="chat-toggle"]') as HTMLElement;
          if (defaultToggle) {
            defaultToggle.style.display = 'none';
          }
        }, 500);
      } catch (error) {
        console.error('Error initializing n8n chat:', error);
      }
    }, 1000);

    // Show popup after delays
    const popup1 = setTimeout(showVectorPopup, 2000);
    const popup2 = setTimeout(showVectorPopup, 4000);
    const popup3 = setTimeout(() => {
      const popup = document.getElementById('vectorPopup');
      if (popup && !popup.classList.contains('show')) {
        console.log('Force showing Alex popup!');
        showVectorPopup();
      }
    }, 10000);

    // Set global functions
    (window as any).openChat = openChat;
    (window as any).hidePopup = hidePopup;

    // Show popup on hover over bottom right
    const hoverTimer = setTimeout(() => {
      const hoverArea = document.createElement('div');
      hoverArea.style.cssText = `
        position: fixed;
        bottom: 0;
        right: 0;
        width: 150px;
        height: 150px;
        z-index: 9998;
        pointer-events: all;
      `;
      
      hoverArea.addEventListener('mouseenter', () => {
        if (!isPopupShown) {
          showVectorPopup();
        }
      });
      
      document.body.appendChild(hoverArea);
    }, 5000);

    // Cleanup function
    return () => {
      clearTimeout(initTimer);
      clearTimeout(popup1);
      clearTimeout(popup2);
      clearTimeout(popup3);
      clearTimeout(hoverTimer);
      
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, [showVectorPopup, openChat, hidePopup, isPopupShown]);

  return (
    <>
      <div id="n8n-chat"></div>
      
      {/* Vector Popup */}
      <div id="vectorPopup" className="vector-popup">
        <button className="close-popup" onClick={hidePopup}>×</button>
        
        <div className="popup-header">
          <div className="popup-avatar">
            <svg width="40" height="40" viewBox="0 0 100 100">
              {/* Face */}
              <circle cx="50" cy="40" r="20" fill="#fdbcb4"/>
              
              {/* Hair */}
              <path d="M30,25 Q50,15 70,25 Q75,30 70,35 Q50,30 30,35 Q25,30 30,25" fill="#8b4513"/>
              
              {/* Eyes */}
              <circle cx="43" cy="38" r="2" fill="#000"/>
              <circle cx="57" cy="38" r="2" fill="#000"/>
              
              {/* Smile */}
              <path d="M42,46 Q50,52 58,46" stroke="#000" strokeWidth="1.5" fill="none"/>
              
              {/* Suit */}
              <rect x="35" y="55" width="30" height="40" fill="#1e3a8a"/>
              
              {/* Shirt */}
              <rect x="42" y="55" width="16" height="40" fill="#ffffff"/>
              
              {/* Tie */}
              <polygon points="48,55 52,55 51,70 49,70" fill="#dc2626"/>
              
              {/* Arms */}
              <circle cx="30" cy="60" r="8" fill="#fdbcb4"/>
              <circle cx="70" cy="60" r="8" fill="#fdbcb4"/>
            </svg>
            
            {/* Waving hand */}
            <div className="avatar-wave">👋</div>
          </div>
          
          <div>
            <div style={{ fontWeight: 600, fontSize: '18px' }}>Hi! I'm Alex</div>
            <div style={{ fontSize: '12px', opacity: 0.9 }}>DTR Consultation Expert</div>
          </div>
        </div>
        
        <div className="popup-content">
          <div className="popup-title">Need assistance with your consultation?</div>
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

          <button className="chat-button" onClick={openChat}>
            <span className="chat-icon">💬</span>Start Chat with Alex
          </button>
        </div>
      </div>
    </>
  );
}

export { CustomN8NChat };