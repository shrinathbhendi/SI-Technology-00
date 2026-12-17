import { useState, useEffect } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { getWhatsAppUrl, SITE_CONFIG } from "../../constants/siteConfig";

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2.5 sm:gap-3">
      {/* Phone Call Float */}
      <a
        href={`tel:${SITE_CONFIG.contact.phoneTel}`}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0a1128] hover:bg-blue-900 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer border border-blue-500/20 shadow-blue-950/40"
        aria-label="Call Us"
        title="Call Us"
      >
        <Phone size={19} className="sm:w-5 sm:h-5" />
      </a>

      {/* WhatsApp Float */}
      <a
        href={getWhatsAppUrl("Hi, I am browsing your website and want to discuss custom engineering profiles.")}
        target="_blank"
        rel="noopener noreferrer"
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer border border-emerald-400/20"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp size={22} className="sm:w-6 sm:h-6" />
      </a>

      {/* Instagram Float (Phone View Only) */}
      <a
        href={SITE_CONFIG.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer sm:hidden border border-pink-400/20"
        aria-label="Follow on Instagram"
        title="Follow on Instagram"
      >
        <FaInstagram size={21} />
      </a>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0a1128] hover:bg-blue-600 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer border border-blue-500/30 animate-fade-in"
          aria-label="Scroll to top"
          title="Scroll to Top"
        >
          <ArrowUp size={19} className="sm:w-5 sm:h-5" />
        </button>
      )}
    </div>
  );
}
