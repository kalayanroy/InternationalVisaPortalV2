import { useEffect } from "react";

export default function ChatWidget() {
  useEffect(() => {
    let chatInstance: any;

    const loadChat = async () => {
      try {
        const { createChat } = await import(
          "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js"
        );

        chatInstance = createChat({
          webhookUrl:
            "https://dtrconsultationanz.app.n8n.cloud/webhook/6e1fc8fa-b79b-4bba-9b8b-066b2560964c/chat",
          target: "#n8n-chat",
          mode: "window", // default floating window
          showWelcomeScreen: false,
          loadPreviousSession: true,
          defaultLanguage: "en",
          i18n: {
            en: {
              title: "Alex",
              subtitle: "DTR Expert",
              footer: "DTR Consultation",
              getStarted: "Chat with Alex",
              inputPlaceholder: "Type your question...",
            },
          },
        });
      } catch (err) {
        console.error("Failed to load n8n chat:", err);
      }
    };

    loadChat();

    return () => {
      // cleanup on unmount
      const container = document.querySelector("#n8n-chat");
      if (container) container.innerHTML = "";
    };
  }, []);

  return <div id="n8n-chat" />;
}
