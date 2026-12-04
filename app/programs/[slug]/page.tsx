import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, MapPin, Download } from "lucide-react";
import { concertPrograms, getConcertProgram } from "@/data/programs";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return concertPrograms.map((program) => ({ slug: program.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const program = getConcertProgram(slug);
  if (!program) return {};

  const title = `${program.title} (${program.edition}) – Program`;
  const description = `The program for ${program.title} (${program.edition}) by VocalEssence Chorale Ghana.`;
  return {
    title,
    description,
    alternates: { canonical: `https://vecghana.com/programs/${program.slug}` },
    openGraph: {
      title,
      description,
      url: `https://vecghana.com/programs/${program.slug}`,
      images: [`https://vecghana.com${program.poster}`],
    },
  };
}

export default async function ProgramPage({ params }: { params: Params }) {
  const { slug } = await params;
  const program = getConcertProgram(slug);
  if (!program) notFound();

  return (
    <article className="program-page">
      <header className="program-hero">
        <div className="container program-hero-inner">
          <div className="program-poster">
            <Image
              src={program.poster}
              alt={`${program.title} (${program.edition}) concert poster`}
              fill
              priority
              sizes="(max-width: 700px) 70vw, 320px"
            />
          </div>
          <div>
            <div className="badge-pill dark">{program.edition}</div>
            <h1>{program.title}</h1>
            <p className="program-subtitle">Concert Program</p>
            <ul className="program-meta">
              <li>
                <Calendar size={16} /> {program.dateInfo}
              </li>
              <li>
                <MapPin size={16} /> {program.location}
              </li>
            </ul>
            <a className="btn btn-outline-white btn-sm" href={program.pdf} download>
              <Download size={16} /> Download PDF
            </a>
          </div>
        </div>
      </header>

      <div className="container program-body">
        <section className="program-welcome">
          <h2>About {program.title}</h2>
          {program.welcome.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
          <p className="program-signoff">{program.signOff}</p>
        </section>

        {program.sections.map((section) => (
          <section key={section.title} className="program-section">
            <h2>{section.title}</h2>
            {section.subtitle && <p className="program-section-subtitle">{section.subtitle}</p>}
            <ol className="program-list">
              {section.items.map((item, idx) => (
                <li key={idx}>
                  <span className="program-step">{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section className="program-section program-closing">
          <h2>Join In The Conversation</h2>
          <p>
            Share your experiences with the hashtag <strong>{program.hashtag}</strong> and tag us.
          </p>
          <p className="program-signoff">Thank you for joining us!</p>
        </section>
      </div>
    </article>
  );
}
