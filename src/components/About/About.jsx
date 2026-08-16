import { HiOutlineHeart, HiOutlineBookOpen, HiOutlineClock } from 'react-icons/hi'
import Reveal from '../Reveal.jsx'
import './About.css'

const VALUES = [
  {
    icon: HiOutlineHeart,
    color: 'var(--orange)',
    bg: 'rgba(242, 121, 59, 0.14)',
    title: 'Acompanhamento próximo',
    text: 'Turmas organizadas para que professores conheçam de verdade o ritmo e as necessidades de cada aluno.',
  },
  {
    icon: HiOutlineBookOpen,
    color: 'var(--teal)',
    bg: 'rgba(47, 168, 156, 0.14)',
    title: 'Base pedagógica sólida',
    text: 'Da educação infantil ao fundamental I, com conteúdo estruturado para garantir uma alfabetização segura.',
  },
  {
    icon: HiOutlineClock,
    color: 'var(--green)',
    bg: 'rgba(76, 175, 109, 0.14)',
    title: 'Ensino integral',
    text: 'Horário estendido para as famílias que precisam conciliar rotina de trabalho com a educação dos filhos.',
  },
]

export default function About() {
  return (
    <section className="about" id="sobre">
      <div className="container">
        <Reveal className="about-head">
          <span className="eyebrow">Quem somos</span>
          <h2>Uma escola pensada para crescer junto com cada família</h2>
        </Reveal>

        <div className="about-grid">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} scale>
              <div className="value-card interactive-hover">
                <div className="icon-circle" style={{ background: v.bg, color: v.color }}>
                  <v.icon size={26} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
