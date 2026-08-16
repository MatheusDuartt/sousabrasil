import Reveal from '../Reveal.jsx'
import './Testimonials.css'

const TESTIMONIALS = [
  {
    quote:
      '"Minha filha entrou tímida na educação infantil e hoje já lê sozinha. A atenção dos professores fez toda diferença."',
    initial: 'M',
    color: 'var(--orange)',
    role: 'Mãe de aluna',
    segment: 'Educação Infantil',
  },
  {
    quote:
      '"O ensino integral resolveu nossa rotina. Meu filho volta para casa com a tarefa feita e ainda contando as novidades do dia."',
    initial: 'P',
    color: 'var(--teal)',
    role: 'Pai de aluno',
    segment: 'Ensino Integral',
  },
  {
    quote:
      '"A comunicação da escola é muito próxima. Sempre sabemos como está o desenvolvimento do nosso filho."',
    initial: 'R',
    color: 'var(--green)',
    role: 'Responsável',
    segment: 'Fundamental I',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="depoimentos">
      <div className="container">
        <Reveal className="testimonials-head">
          <span className="eyebrow">Famílias Sousa Brasil</span>
          <h2>Quem confia, recomenda</h2>
        </Reveal>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.role + t.segment} delay={i * 0.12} scale>
              <div className="testimonial-card interactive-hover">
                <p className="quote">{t.quote}</p>
                <div className="person">
                  <div className="avatar" style={{ background: t.color }}>
                    {t.initial}
                  </div>
                  <div>
                    <b>{t.role}</b>
                    <span>{t.segment}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
