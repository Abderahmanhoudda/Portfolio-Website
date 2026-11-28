import { JOURNEY } from '../data/site'
import { IconCheck } from './Icons'

export default function Journey() {
  return (
    <section className="section section-anchor section--muted" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">04 / Learning journey</p>
          <h2 id="journey-title">A path built through implementation.</h2>
        </div>
        <ol className="journey-list">
          {JOURNEY.map((step, index) => (
            <li className="journey-item" key={step.title}>
              <span className="journey-marker"><IconCheck size={16} /></span>
              <span className="journey-number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
