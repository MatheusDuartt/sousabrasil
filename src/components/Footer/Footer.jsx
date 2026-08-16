import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import './Footer.css'

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=5585988004584'
const INSTAGRAM_URL = 'https://instagram.com/sousa_brasil_250'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <span className="mark">
                <span />
              </span>
              Colégio Sousa Brasil
            </a>
            <p>
              Um esforço conjunto a serviço da educação. Educação infantil,
              ensino fundamental I e ensino integral em Pacatuba, Ceará.
            </p>
            <div className="footer-social">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={17} />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <FaWhatsapp size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4>Navegação</h4>
            <ul>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#ensino">Segmentos</a></li>
              <li><a href="#rotina">Processo</a></li>
              <li><a href="#depoimentos">Famílias</a></li>
            </ul>
          </div>

          <div>
            <h4>Segmentos</h4>
            <ul>
              <li><a href="#ensino">Educação Infantil</a></li>
              <li><a href="#ensino">Ensino Fundamental I</a></li>
              <li><a href="#ensino">Ensino Integral</a></li>
            </ul>
          </div>

          <div>
            <h4>Contato</h4>
            <ul>
              <li>R. 12, 46 — Pacatuba, CE</li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  (85) 98800-4584
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  @sousa_brasil_250
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Colégio Sousa Brasil. Todos os direitos reservados.</span>
          <span>Private School · Pacatuba, Ceará</span>
        </div>
      </div>
    </footer>
  )
}
