'use client';

import Image from 'next/image';
import { NeonButton } from '@repo/neon-react/client/neon-button';
import { NeonMarquee } from '@repo/neon-react/client/neon-marquee';
import { NeonPizzaBuilder } from '@repo/neon-react/client/neon-pizza-builder';
import { NeonPresetCard } from '@repo/neon-react/client/neon-preset-card';
import { NeonReviewCard } from '@repo/neon-react/client/neon-review-card';
import { NeonSectionHeading } from '@repo/neon-react/client/neon-section-heading';
import { NeonStat } from '@repo/neon-react/client/neon-stat';
import type { LandingData } from '../../lib/landing-data';
import styles from './landing.module.css';

export default function ClientLanding({ data }: { data: LandingData }) {
  return (
    <main className={styles.landing}>
      <header className={styles.nav}>
        <a className={styles.logo} href="#top">
          Pizzalio
        </a>
        <nav className={styles.navLinks}>
          <a href="#builder">Builder</a>
          <a href="#how">How it works</a>
          <a href="#pies">House pies</a>
          <NeonButton href="#builder" variant="secondary" size="sm">
            Order now
          </NeonButton>
        </nav>
      </header>

      <section id="top" className={styles.hero}>
        <div className={styles.heroCopy}>
          <NeonSectionHeading eyebrow={data.hero.eyebrow} heading={data.hero.heading} accent={data.hero.accent} />
          <p>{data.hero.description}</p>
          <div className={styles.actions}>
            <NeonButton href="#builder" size="lg">
              Start building
            </NeonButton>
            <NeonButton href="#pies" variant="outline" size="lg">
              See house pies
            </NeonButton>
          </div>
          <div className={styles.stats}>
            {data.stats.map(s => (
              <NeonStat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
        <div className={styles.heroArt}>
          <Image
            src="/api/images/pizza-top-760.webp"
            alt="Wood-fired pepperoni pizza from above"
            width={760}
            height={760}
            priority
            unoptimized
            className={styles.heroArtImg}
          />
          <i className={styles.tomato} />
          <i className={styles.basil} />
        </div>
      </section>

      <NeonMarquee />

      <section id="how" className={styles.how}>
        <div className={styles.howImage}>
          <Image
            src="/api/images/person-slice-1080.webp"
            alt="Guest enjoying a pizza slice"
            width={1080}
            height={720}
            unoptimized
            className={styles.sliceImg}
          />
        </div>
        <div>
          <NeonSectionHeading inverse heading="Three steps, one pizza" />
          <p className={styles.intro}>{data.howIntro}</p>
          <ol className={styles.howList}>
            {data.steps.map(step => (
              <li key={step.num} className={styles.howItem}>
                <b className={styles.stepNum}>{step.num}</b>
                <span className={styles.stepText}>
                  <strong className={styles.stepTitle}>{step.title}</strong>
                  <small className={styles.stepDesc}>{step.desc}</small>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NeonPizzaBuilder id="builder" />

      <section id="pies" className={styles.pies}>
        <NeonSectionHeading heading="House pies" />
        <p className={styles.piesText}>
          One tap loads a classic into the client-side builder. Change anything you like from there.
        </p>
        <div className={styles.presetGrid}>
          {data.pies.map(pie => (
            <NeonPresetCard
              key={pie.name}
              name={pie.name}
              description={pie.description}
              price={pie.price}
              toppings={pie.toppings}
            />
          ))}
        </div>
      </section>

      <section className={styles.reviews}>
        <div className={styles.reviewsInner}>
          <NeonSectionHeading inverse heading="Guest love" accent="♥" />
          <div className={styles.reviewGrid}>
            {data.reviews.map(r => (
              <NeonReviewCard key={r.name} name={r.name} role={r.role} quote={r.quote} />
            ))}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <NeonSectionHeading heading={data.footer.heading} accent={data.footer.accent} />
          <p className={styles.footerText}>{data.footer.address}</p>
        </div>
        <NeonButton href="#builder" size="lg">Order now →</NeonButton>
      </footer>
    </main>
  );
}
