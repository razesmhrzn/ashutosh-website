import Image from "next/image";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import styles from "./resources-page.module.css";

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
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className="sr-only">Resources</h1>
        <div className={styles.heroArt}>
          <Image src="/assets/resources-banner.webp" alt="" fill priority sizes="(max-width: 1920px) 100vw, 1920px"/>
        </div>
      </div>
      <section className={`shell ${styles.library}`} aria-labelledby="resources-heading">
        <h2 id="resources-heading">Free resources to streamline your operations</h2>
        <ul className={styles.list} role="list">
          {resources.map(({ title, href, image }) => (
            <li key={href} className={styles.card}>
              <div className={styles.cardContent}>
                <a className={styles.cardTitle} href={href} target="_blank" rel="noopener noreferrer">
                  <span>{title}</span> <ArrowUpRight size={16} aria-hidden="true"/>
                </a>
              </div>
              <a className={styles.cardImage} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} on Google Drive`}>
                <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1034px) 35vw, 342px"/>
              </a>
            </li>
          ))}
        </ul>
        <a className={`journal-back ${styles.back}`} href="/blog">
          <ArrowUpLeft size={16} aria-hidden="true"/> Back to BLOG
        </a>
      </section>
    </div>
  );
}
