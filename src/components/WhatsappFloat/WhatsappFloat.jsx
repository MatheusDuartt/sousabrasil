import { FaWhatsapp } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './WhatsappFloat.css'

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5585988004584'

export default function WhatsappFloat() {
  return (
    <motion.a
      className="wa-float interactive-hover"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 14 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <FaWhatsapp size={26} color="#fff" />
    </motion.a>
  )
}
