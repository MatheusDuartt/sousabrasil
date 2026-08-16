import Reveal from '../Reveal.jsx'
import { createRipple } from '../../hooks/useRipple'
import './CTA.css'

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5585988004584'

export default function CTA() {
  return (
    <section className="cta-final">
      <div className="container">
        <Reveal scale>
          <div className="cta-box interactive-hover">
            <div className="cta-blob cta-blob-1" />
            <div className="cta-blob cta-blob-2" />
            <h2>Vem conhecer o Colégio Sousa Brasil de perto</h2>
            <p>
              Agende uma visita e veja como cuidamos de cada etapa da
              educação do seu filho, da educação infantil ao ensino integral.
            </p>
            <a
              className="btn btn-light"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={createRipple}
            >
              Agendar visita pelo WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
