import Reveal from '../Reveal.jsx'
import './Process.css'

const STEPS = [
  {
    n: 1,
    color: 'var(--orange)',
    title: 'Contato inicial',
    text: 'Você fala com a secretaria pelo WhatsApp e recebe todas as informações do segmento desejado.',
  },
  {
    n: 2,
    color: 'var(--teal)',
    title: 'Visita à escola',
    text: 'Conheça a estrutura, as turmas e converse com a coordenação pedagógica pessoalmente.',
  },
  {
    n: 3,
    color: 'var(--green)',
    title: 'Matrícula',
    text: 'Documentação simples e orientação completa sobre uniforme, material e calendário.',
  },
  {
    n: 4,
    color: 'var(--pink)',
    title: 'Primeiro dia',
    text: 'Acolhimento especial para o aluno e a família na chegada à nova turma.',
  },
]

export default function Process() {
  return (
    <section className="process" id="rotina">
      <div className="container">
        <Reveal className="process-head">
          <span className="eyebrow">Como funciona</span>
          <h2>Da matrícula à primeira semana de aula</h2>
        </Reveal>

        <div className="timeline">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.12}>
              <div className="t-step interactive-hover">
                <div className="t-dot" style={{ background: step.color }}>
                  {step.n}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
