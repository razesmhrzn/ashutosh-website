import Image from "next/image";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";

const resources = [
  {
    title: "Housekeeping Cleaning Schedule",
    href: "https://drive.google.com/file/d/1paJaas-Crxif9fZP1OKi-eixQ68AtwAX/view?usp=sharing",
    image: "/assets/resources-cleaning-schedule.webp",
  },
  {
    title: "Washroom Daily Cleaning Procedure",
    href: "https://drive.google.com/file/d/12MPveat8IQCjp1Js7FGU9CFbFOlQ6_gc/view?usp=sharing",
    image: "/assets/resources-washroom-cleaning.webp",
  },
];

export function ResourcesPage() {
  return (
    <div className="resources-page">
      <div className="resources-hero">
        <h1 className="sr-only">Resources</h1>
        <div className="resources-hero-art">
          <Image src="/assets/resources-banner.webp" alt="" fill priority sizes="(max-width: 1920px) 100vw, 1920px"/>
        </div>
      </div>
      <section className="shell resources-library" aria-labelledby="resources-heading">
        <h2 id="resources-heading">Free resources to streamline your operations</h2>
        <ul className="resources-list" role="list">
          {resources.map(({ title, href, image }) => (
            <li key={href} className="resources-card">
              <div className="resources-card-content">
                <a className="resources-card-title" href={href} target="_blank" rel="noopener noreferrer">
                  <span>{title}</span> <ArrowUpRight size={16} aria-hidden="true"/>
                </a>
              </div>
              <a className="resources-card-image" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} on Google Drive`}>
                <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1034px) 35vw, 342px"/>
              </a>
            </li>
          ))}
        </ul>
        <a className="journal-back resources-back" href="/blog">
          <ArrowUpLeft size={16} aria-hidden="true"/> Back to BLOG
        </a>
      </section>
    </div>
  );
}
