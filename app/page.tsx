import Image from "next/image";
import Link from "next/link";
import { Landscape } from "@/components/Landscape";
import { Footer, Header, Needed } from "@/components/ui";
import { draft, person, pharmacy, prevention, projects } from "@/content/site";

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
              {pharmacy.location ? <p className="meta">{pharmacy.location}</p> : <Needed>Town and region to add</Needed>}
            </div>
            {pharmacy.photo
              ? <Image className="photo" src={pharmacy.photo} alt={pharmacy.name} width={1200} height={900} />
              : draft && <div className="photo-slot"><Needed>Photo of you at {pharmacy.name}</Needed></div>}
          </div>
        </section>

        <section id="prevention" className="prevention">
          <div className="wrap">
            <h2>{prevention.heading}</h2>
            <p className="lead">{prevention.body}</p>
            {person.instagram
              ? <a className="button" href={person.instagram}>Watch on Instagram</a>
              : <Needed>Instagram link to add</Needed>}
            {prevention.posts.length > 0 ? (
              <ul className="posts">
                {prevention.posts.map((p) => (
                  <li key={p.url}><a href={p.url}><Image src={p.image} alt="" width={540} height={675} /><span>{p.title}</span></a></li>
                ))}
              </ul>
            ) : draft && (
              <ul className="posts">
                {["First", "Second", "Third"].map((n) => <li key={n} className="post-slot"><Needed>{n} featured post</Needed></li>)}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
