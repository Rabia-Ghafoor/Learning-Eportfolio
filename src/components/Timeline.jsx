import Icon from './Icon.jsx';
import { projects } from '../data/projects.js';

const units = [
  { slug: 'reading-as-a-lens', icon: 'file', focus: 'Analytical writing' },
  { slug: 'inquiry-based-research-essay', icon: 'book', focus: 'Inquiry and research' },
  { slug: 'podcast', icon: 'mic', focus: 'Audio storytelling and reflection' },
];

export default function Timeline() {
  return <section className="timeline-section" aria-labelledby="timeline-title">
    <div className="timeline-heading">
      <span className="eyebrow"> MY LEARNING JOURNEY IN ENG-W131</span>
      <h2 id="timeline-title">Timeline<span className="accent">.</span></h2>
      <p>From Unit 1 to Unit 3, explore the development of my writing, research and reflection.</p>
    </div>
    <ol className="timeline">
      {units.map((unit, index) => {
        const original = projects.find(p => p.slug === unit.slug && p.version === 'original');
        const revised = projects.find(p => p.slug === unit.slug && p.version === 'revised');
        const label = `Unit ${index + 1}`;
        return <li className="timeline-item" key={unit.slug}>
          <div className="timeline-marker"><Icon name={unit.icon} size={23}/></div>
          <span className="timeline-unit">{label}</span>
          <article className="timeline-card">
            <span className="eyebrow">{unit.focus}</span>
            <h3>{original.title}</h3>
            <p>{original.description}</p>
            <div className="timeline-links">
              <a className="secondary-button" href={`#${original.path}`} aria-label={`Original ${original.title}`}>Original <Icon name="diagonal" size={15}/></a>
              <a className="primary-button" href={`#${revised.path}`} aria-label={`Revised ${revised.title}`}>Revised <Icon name="diagonal" size={15}/></a>
            </div>
          </article>
        </li>;
      })}
    </ol>
  </section>;
}
