import PageHeading from '../components/PageHeading.jsx';
import PodcastPlayer from '../components/PodcastPlayer.jsx';
import PdfViewer from '../components/PdfViewer.jsx';

// Both versions use the same layout, with their own audio, PDF and notes.
export default function PodcastDetail({ item }) {
  const other = item.version === 'original' ? 'revised' : 'original';
  return <>
    <a href={`#/${item.version}`} className="text-link">← Back to {item.versionLabel}</a>
    <PageHeading eyebrow={item.versionLabel} title={item.title} description={item.description}/>
    <article className="detail-prose podcast-detail">
      {item.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <section className="podcast-section">
        <h2><span className="eyebrow">01 / </span>The Podcast</h2>
        <PodcastPlayer item={item}/>
      </section>
      <section className="podcast-section">
        <h2><span className="eyebrow">02 / </span>Reflection Essay</h2>
        <PdfViewer file={item.document} title="Podcast reflection essay"/>
      </section>
      <section className="podcast-section prose">
        <h2><span className="eyebrow">03 / </span>The Process</h2>
        {item.process?.length ? item.process.map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p>Podcast planning, research and learning notes will be added here.</p>}
      </section>
      <a className="secondary-button" href={`#/${other}/podcast`}>View {other} version →</a>
    </article>
  </>;
}
