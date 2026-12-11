import { site, asset } from '../data/site.js';
import Timeline from '../components/Timeline.jsx';
import Icon from '../components/Icon.jsx';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <i className="status-dot"/>
            LEARNING EPORTFOLIO
          </span>

          <h1>
            Rabia<br/>
            <em>Ghafoor<span className="accent">.</span></em>
          </h1>

          <p className="hero-subtitle">{site.subtitle}</p>

          <div className="hero-actions">
            <a className="primary-button" href="#/original">
              Explore my work <Icon name="arrow"/>
            </a>
            <a className="secondary-button" href="#/about">
              About Me
            </a>
          </div>
        </div>

        <div
          className="hero-visual hero-figure-stage"
          aria-hidden="true"
        >
          <img
            className="hero-floating-figure"
            src={asset("images/home-floating.png")}
            alt=""
            width="467"
            height="467"
            decoding="async"
          />
        </div>
      </section>

      <Timeline/>
    </>
  );
}