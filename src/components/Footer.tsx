import { motion } from "framer-motion";
import { Send, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="mb-4">
            <span className="block font-bold text-xl mb-1">Денис Шумейко</span>
            <span className="block text-sm text-primary-foreground/70">Стратег. Практик. Лидер.</span>
          </p>
          
          <div className="flex justify-center flex-wrap gap-4 mb-8">
            <a
              href="https://t.me/DenisBrandMenedjer"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full bg-primary-foreground/10 flex items-center justify-center gap-2 hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
              aria-label="Telegram"
            >
              <Send size={16} />
              <span>@DenisBrandMenedjer</span>
            </a>
            <a
              href="tel:+998946094958"
              className="h-10 px-4 rounded-full bg-primary-foreground/10 flex items-center justify-center gap-2 hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
            >
              <Phone size={16} />
              <span>+998 94 609-49-58</span>
            </a>
            <a
              href="tel:+998888694958"
              className="h-10 px-4 rounded-full bg-primary-foreground/10 flex items-center justify-center gap-2 hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
            >
              <Phone size={16} />
              <span>+998 88 869-49-58</span>
            </a>
          </div>

          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} Denis Shumeyko. Все права защищены.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
