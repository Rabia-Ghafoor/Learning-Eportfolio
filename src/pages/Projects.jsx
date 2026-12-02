import PageHeading from '../components/PageHeading.jsx';
import WorkCard from '../components/WorkCard.jsx';
import PdfViewer from '../components/PdfViewer.jsx';
import { projects } from '../data/projects.js';
export default function Projects({ version }) {
  const items = projects.filter(p => p.version === version.id);
  return <>
    <PageHeading eyebrow="Learning ePortfolio / Projects" title={version.label} description={version.id === 'original' ? 'Explore or download my original assignments.' : 'Explore the revised versions of my assignments.'}/>
    {version.id === 'original' ? <div className="original-list">{items.map(item => <section className="original-row" key={item.path}><div><h2><a href={`#${item.path}`}>{item.title}</a></h2><p>{item.description}</p><a className="text-link" href={`#${item.path}`}>View assignment →</a></div><PdfViewer compact file={item.document} title={item.title}/></section>)}</div> : <div className="work-grid">{items.map((p,i)=><WorkCard key={p.path} item={p} index={i}/>)}</div>}
  </>;
}
