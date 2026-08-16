import Reveal from '../Reveal.jsx'
import './Services.css'

const SEGMENTS = [
  {
    tag: 'Primeira etapa',
    tagColor: '#f2a97d',
    tagBg: 'rgba(242, 121, 59, 0.18)',
    dot: 'var(--orange)',
    title: 'Educação Infantil',
    text: 'Descoberta do mundo por meio do brincar, da linguagem e da convivência em grupo.',
    items: [
      'Desenvolvimento motor e sensorial',
      'Rotina afetiva e acolhedora',
      'Primeiros passos da linguagem oral e escrita',
    ],
  },
  {
    tag: 'Segunda etapa',
    tagColor: '#7fd9ce',
    tagBg: 'rgba(47, 168, 156, 0.18)',
    dot: 'var(--teal)',
    title: 'Ensino Fundamental I',
    text: 'Consolidação da alfabetização e construção da autonomia nos estudos.',
    items: [
      'Leitura, escrita e raciocínio lógico',
      'Projetos interdisciplinares',
      'Acompanhamento pedagógico individual',
    ],
  },
  {
    tag: 'Horário estendido',
    tagColor: '#9bdbb1',
    tagBg: 'rgba(76, 175, 109, 0.18)',
    dot: 'var(--green)',
    title: 'Ensino Integral',
    text: 'Mais tempo de aprendizado, atividades orientadas e apoio nas tarefas escolares.',
    items: [
      'Reforço escolar acompanhado',
      'Atividades lúdicas e culturais',
      'Alimentação e descanso estruturados',
    ],
  },
]

export default function Services() {
  return (
    <section className="services" id="ensino">
      <div className="container">
        <div className="services-head">
          <Reveal>
            <span className="eyebrow">Segmentos de ensino</span>
            <h2>Um caminho pensado para cada fase</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              Da primeira infância à consolidação da leitura e da escrita,
              cada etapa tem sua proposta própria.
            </p>
          </Reveal>
        </div>

        <div className="services-grid">
          {SEGMENTS.map((seg, i) => (
            <Reveal key={seg.title} delay={i * 0.12} direction={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}>
              <div className="service-card interactive-hover">
                <span className="tag" style={{ background: seg.tagBg, color: seg.tagColor }}>
                  {seg.tag}
                </span>
                <h3>{seg.title}</h3>
                <p>{seg.text}</p>
                <ul>
                  {seg.items.map((it) => (
                    <li key={it} style={{ '--dot-color': seg.dot }}>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
