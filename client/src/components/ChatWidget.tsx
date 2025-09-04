import React, { useEffect } from "react";

export default function ChatWidget() {
  useEffect(() => {
    let chatInstance: any;

    const loadChat = async () => {
      const { createChat } = await import(
        "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js"
      );
      console.log("Chat library loaded", createChat); // Debug log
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
          "I'm Alex from DTR Consultation. How can I assist you today?",
        ],
        i18n: {
          en: {
            title: "Alex",
            subtitle: "DTR Expert",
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
    };

    loadChat();

    return () => {
      if (chatInstance) {
        const container = document.querySelector("#n8n-chat");
        if (container) container.innerHTML = "";
      }
    };
  }, []);

  return <div id="n8n-chat" />;
}
