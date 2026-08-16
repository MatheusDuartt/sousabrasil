import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineMenuAlt4, HiOutlineX } from 'react-icons/hi'
import { createRipple } from '../../hooks/useRipple'
import './Navbar.css'

const LINKS = [
  { href: '#top', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#ensino', label: 'Segmentos' },
  { href: '#rotina', label: 'Processo' },
  { href: '#depoimentos', label: 'Famílias' },
]

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5585988004584'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="mark">
            <span />
          </span>
          Colégio Sousa Brasil
        </a>

        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a
          className="btn btn-primary desktop-only"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={createRipple}
        >
          Falar no WhatsApp
        </a>

        <button
          className="burger"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <HiOutlineX size={26} /> : <HiOutlineMenuAlt4 size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              className="btn btn-primary"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + LINKS.length * 0.06 }}
            >
              Falar no WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
