import { FaWhatsapp } from "react-icons/fa";
import { contact } from "@/data/contact";

export default function WhatsAppButton() {
  if (!contact.whatsapp) return null;

  const number = contact.whatsapp.replace(/\D/g, "");

  const message = encodeURIComponent(
    "আসসালামু আলাইকুম। ShadShuddhi Energy Snack সম্পর্কে জানতে চাই।"
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact ShadShuddhi on WhatsApp"
      className="fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#B7F56B] text-black shadow-lg transition-transform hover:scale-110 md:bottom-6 md:right-6 md:h-14 md:w-14"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
