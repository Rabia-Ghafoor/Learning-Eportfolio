
import PageHeading from '../components/PageHeading.jsx';
import PodcastDetail from './PodcastDetail.jsx';
import PdfViewer from '../components/PdfViewer.jsx';
import OriginalDetail from './OriginalDetail.jsx';

export default function Detail({ item }) {
  if (item.slug === 'podcast') return <PodcastDetail item={item}/>;
  if (item.version === 'original') return <OriginalDetail item={item}/>;

  return <>
    <a href="#/revised" className="text-link">
      ← Back to Revised Projects
    </a>

    <PageHeading
      eyebrow={`Revised Projects / ${item.category}`}
      title={item.title}
      description={item.description}
    />

    <article className="prose detail-prose">

      {item.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}

      <PdfViewer file={item.document} title={item.title}/>

      <h2>The Process</h2>
      {item.process?.map((p, i) => <p key={i}>{p}</p>)}

      <h2>Results</h2>
      {item.results?.map((p, i) => <p key={i}>{p}</p>)}

      <h2>Significance</h2>
      {item.significance?.map((p, i) => <p key={i}>{p}</p>)}

      <a className="secondary-button" href={`#/original/${item.slug}`}>
        View original version →
      </a>

    </article>
  </>;
}
