import { motion } from 'framer-motion'
import { HiOutlineChatAlt2 } from 'react-icons/hi'
import { createRipple } from '../../hooks/useRipple'
import './Hero.css'

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5585988004584'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.span variants={item} className="eyebrow">
            Educação Infantil · Fundamental I · Ensino Integral
          </motion.span>

          <motion.h1 variants={item}>
            Um esforço conjunto
            <br />a serviço da <span className="accent">educação.</span>
          </motion.h1>

          <motion.p variants={item} className="lead">
            Em Pacatuba, o Colégio Sousa Brasil acompanha cada criança desde os
            primeiros passos na educação infantil até a conquista da autonomia
            no fundamental, com carinho, estrutura e ensino integral para as
            famílias que precisam de mais tempo.
          </motion.p>

          <motion.div variants={item} className="hero-ctas">
            <a
              className="btn btn-primary"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={createRipple}
            >
              Agendar uma visita
            </a>
            <a className="btn btn-ghost" href="#ensino" onClick={createRipple}>
              Conhecer os segmentos
            </a>
          </motion.div>

          <motion.div variants={item} className="hero-stats">
            <div className="stat">
              <b>3.900+</b>
              <span>famílias na nossa comunidade</span>
            </div>
            <div className="stat">
              <b>3</b>
              <span>segmentos de ensino</span>
            </div>
            <div className="stat">
              <b>R. 12, 46</b>
              <span>Pacatuba · Ceará</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="hero-photo-frame interactive-hover">
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800&auto=format&fit=crop"
              alt="Fachada colorida do Colégio Sousa Brasil"
            />
          </div>

          <motion.div
            className="hero-badge interactive-hover"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="icon-circle">
              <HiOutlineChatAlt2 size={20} />
            </div>
            <div>
              <b>Fale agora no WhatsApp</b>
              <span>(85) 98800-4584</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
