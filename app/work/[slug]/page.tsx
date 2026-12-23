import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header, Needed } from "@/components/ui";
import { projects } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name, description: p?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <>
      <div className={`project case ${p.theme}`}>
        <Header />
        <div className="wrap">
          <h1>{p.name}</h1>
          <p className="lead">{p.summary}</p>
          <p className="meta">{p.role}, {p.years}</p>
          <figure>
            <Image src={p.images[0].src} alt={p.images[0].alt} width={1920} height={1200} sizes="(max-width: 1200px) 92vw, 1100px" preload />
            <figcaption>{p.images[0].caption}</figcaption>
          </figure>
        </div>
      </div>
      <main id="main" className="wrap article">
        <section className="pair">
          <div><h2>The problem</h2><p>{p.problem}</p></div>
          <div><h2>The idea</h2><p>{p.approach}</p></div>
        </section>
        <section>
          <h2>{p.listHeading}</h2>
          <ul className="steps">{p.list.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ul>
        </section>
        <section className="pair">
          <div>
            <h2>My part</h2>
            <ul className="did">{p.contribution.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div>
            <h2>Look closer</h2>
            <p><a href={p.code}>View the code on GitHub</a></p>
            <p>{p.live ? <a href={p.live}>Visit {p.name}</a> : <Needed>Live link to add</Needed>}</p>
          </div>
        </section>
        {p.images.slice(1).map((i) => (
          <figure key={i.src}>
            <Image src={i.src} alt={i.alt} width={1920} height={1200} sizes="(max-width: 1200px) 92vw, 1100px" />
            <figcaption>{i.caption}</figcaption>
          </figure>
        ))}
        <p className="next"><Link href={`/work/${next.slug}`}>Next: {next.name}</Link></p>
      </main>
      <Footer />
    </>
  );
}
