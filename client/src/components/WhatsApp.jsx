import { MessageCircle } from "lucide-react";

export default function WhatsAppFloating() {
  const phoneNumber = "8801712345678"; // এখানে তোমার WhatsApp নাম্বার বসাও (country code সহ)
  const message = "Hello! I need more information."; // Default message

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message,
  )}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bg-[#25D366] hover:bg-[#20b954] text-white p-4 rounded-full shadow-lg z-50 transition-all duration-300 hover:scale-110"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
