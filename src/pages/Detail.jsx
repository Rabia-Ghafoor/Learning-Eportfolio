import PageHeading from '../components/PageHeading.jsx';
import PodcastDetail from './PodcastDetail.jsx';
import PdfViewer from '../components/PdfViewer.jsx';
import OriginalDetail from './OriginalDetail.jsx';
export default function Detail({ item }) {
  if (item.slug === 'podcast') return <PodcastDetail item={item}/>;
  if (item.version === 'original') return <OriginalDetail item={item}/>;
  return <>
    <a href="#/revised" className="text-link">← Back to Revised Projects</a>
    <PageHeading eyebrow={`Revised Projects / ${item.category}`} title={item.title} description={item.description}/>
    <article className="prose detail-prose">
      {item.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}
      <PdfViewer file={item.document} title={item.title}/>
      <h2>The Process</h2>
      {item.process?.length ? item.process.map((p,i)=><p key={i}>{p}</p>) : <p>Project process and learning notes will be added here.</p>}


    <h2>Results</h2>
    {item.process?.length ? item.process.map((p,i)=><p key={i}>{p}</p>) : <p>Project process and learning notes will be added here.</p>}

    <h2>Significance</h2>
    {item.process?.length ? item.process.map((p,i)=><p key={i}>{p}</p>) : <p>Project process and learning notes will be added here.</p>}
          <a className="secondary-button" href={`#/original/${item.slug}`}>View original version →</a>
        </article>
      </>;
}
