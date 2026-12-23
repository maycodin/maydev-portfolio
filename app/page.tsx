import Image from "next/image";
import Link from "next/link";
import { Landscape } from "@/components/Landscape";
import { Footer, Header } from "@/components/ui";
import { about, person, pharmacy, prevention, projects } from "@/content/site";

export default function Home() {
  return (
    <>
      <div className="hero">
        <Header />
        <div className="wrap hero-text">
          <h1>{person.headline}</h1>
          <p>{person.intro}</p>
          <div className="actions">
            <a className="button" href="#work">See the work</a>
            {person.instagram
              ? <a className="button plain" href={person.instagram}>Follow on Instagram</a>
              : <a className="button plain" href="#prevention">Health education</a>}
          </div>
        </div>
        <Landscape />
      </div>

      <main id="main">
        <section id="about" className="about">
          <div className="wrap split">
            <Image className="photo" src={about.photo.src} alt={about.photo.alt} width={1500} height={1200} sizes="(max-width: 900px) 92vw, 680px" />
            <div>
              <h2>{about.heading}</h2>
              {about.body.map((t) => <p key={t}>{t}</p>)}
              <p className="education"><strong>{about.education.course}</strong><br />{about.education.place}</p>
            </div>
          </div>
        </section>

        <div id="work">
          {projects.map((p) => (
            <section key={p.slug} className={`project ${p.theme}`} aria-labelledby={p.slug}>
              <div className="wrap split">
                <div>
                  <h2 id={p.slug}>{p.name}</h2>
                  <p className="lead">{p.summary}</p>
                  <p className="meta">{p.role}, {p.years}</p>
                  <Link className="button" href={`/work/${p.slug}`}>Read about {p.name}</Link>
                </div>
                <figure>
                  <Image src={p.images[0].src} alt={p.images[0].alt} width={1920} height={1200} sizes="(max-width: 900px) 92vw, 680px" />
                  <figcaption>{p.images[0].caption}</figcaption>
                </figure>
              </div>
            </section>
          ))}
        </div>

        <section id="pharmacy" className="pharmacy">
          <div className="wrap split">
            <div>
              <h2>{pharmacy.heading}</h2>
              {pharmacy.body.map((t) => <p key={t}>{t}</p>)}
              <h3>{pharmacy.workHeading}</h3>
              <ul className="handled">{pharmacy.work.map((w) => <li key={w}>{w}</li>)}</ul>
              <div className="distance">
                <p><strong>{pharmacy.figure.from}</strong> to <strong>{pharmacy.figure.to}</strong></p>
                <p>{pharmacy.figure.text}</p>
              </div>
              <a className="button plain" href={pharmacy.url}>Visit {pharmacy.name}</a>
              <p className="meta">{pharmacy.location}</p>
            </div>
            <Image className="photo" src={pharmacy.photo.src} alt={pharmacy.photo.alt} width={1200} height={1500} sizes="(max-width: 900px) 92vw, 520px" />
          </div>
        </section>

        <section id="prevention" className="prevention">
          <div className="wrap split">
            <div>
              <h2>{prevention.heading}</h2>
              <p className="lead">{prevention.body}</p>
              {person.instagram && <a className="button" href={person.instagram}>Follow on Instagram</a>}
            </div>
            <a className="reel" href={prevention.reel.url}>
              <svg viewBox="0 0 400 300" aria-hidden="true">
                <path d="M286 40a74 74 0 1 0 54 118 62 62 0 0 1-54-118Z" fill="#ffd166" />
                <g fill="#fff"><circle cx="70" cy="60" r="3" /><circle cx="130" cy="110" r="2" /><circle cx="190" cy="46" r="3" /><circle cx="44" cy="140" r="2" /><circle cx="366" cy="60" r="2" /></g>
                <path d="M30 170h14v110H30ZM356 214h14v66h-14Z" fill="#8f5635" />
                <path d="M44 236h312v26H44Z" fill="#b9462a" />
                <path d="M52 206q0-14 14-14h52q14 0 14 14v30H52Z" fill="#fff" />
                <circle cx="116" cy="196" r="22" fill="#6b3d26" />
                <path d="M128 236c6-40 50-52 100-46 60 6 118 14 126 46Z" fill="#3c9a5b" /><path d="M128 236c4-26 22-40 46-45 4 18 0 34-8 45Z" fill="#5fb96c" />
              </svg>
              <span><strong>{prevention.reel.title}</strong>{prevention.reel.text}<u>Watch the reel</u></span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
