import { NeonButton } from "@repo/neon-react/server/neon-button";
import { NeonCard } from "@repo/neon-react/server/neon-card";
import { NeonMarquee } from "@repo/neon-react/server/neon-marquee";
import { NeonPill } from "@repo/neon-react/server/neon-pill";
import { NeonPizza } from "@repo/neon-react/server/neon-pizza";
import { NeonPresetCard } from "@repo/neon-react/server/neon-preset-card";
import { NeonReviewCard } from "@repo/neon-react/server/neon-review-card";
import { NeonSectionHeading } from "@repo/neon-react/server/neon-section-heading";
import { NeonStat } from "@repo/neon-react/server/neon-stat";
import styles from "./landing.module.css";

export default function ServerLanding() {
  return (
    <main className={styles.landing}>
      <header className={styles.nav}>
        <a className={styles.logo} href="#top">Pizzalio</a>
        <nav className={styles.navLinks}>
          <a href="#builder">Builder</a>
          <a href="#how">How it works</a>
          <a href="#pies">House pies</a>
          <NeonButton href="#builder" variant="secondary" size="sm">Order now</NeonButton>
        </nav>
      </header>

      <section id="top" className={styles.hero}>
        <div className={styles.heroCopy}>
          <NeonSectionHeading
            eyebrow="Fresh out the oven · Via Roma 14"
            heading="Build the pizza you"
            accent="want"
          />
          <p>Seventy-two hour dough, twelve hours of sauce. You pick what goes on top, we fire it at 480°C for ninety seconds.</p>
          <div className={styles.actions}>
            <NeonButton href="#builder" size="lg">Start building</NeonButton>
            <NeonButton href="#pies" variant="outline" size="lg">See house pies</NeonButton>
          </div>
          <div className={styles.stats}>
            <NeonStat value="21" label="Toppings" />
            <NeonStat value="90s" label="In the oven" />
            <NeonStat value="4km" label="We deliver" />
          </div>
        </div>
        <div className={styles.heroArt}>
          <img src="/pizzalio/pizza-top-760.webp" alt="Wood-fired pepperoni pizza from above" />
          <i className={styles.tomato} />
          <i className={styles.basil} />
        </div>
      </section>

      <NeonMarquee />

      <section id="how" className={styles.how}>
        <div className={styles.howImage}>
          <img src="/pizzalio/person-slice-1080.webp" alt="Guest enjoying a pizza slice" />
        </div>
        <div>
          <NeonSectionHeading inverse heading="Three steps, one pizza" />
          <p className={styles.intro}>No checkboxes. Drag what you want onto the dough and watch the price move with you.</p>
          <ol className={styles.howList}>
            <li className={styles.howItem}>
              <b className={styles.stepNum}>Step 01</b>
              <span className={styles.stepText}>
                <strong className={styles.stepTitle}>Pick your base</strong>
                <small className={styles.stepDesc}>Size, crust, sauce, cheese. Four taps and the dough is yours.</small>
              </span>
            </li>
            <li className={styles.howItem}>
              <b className={styles.stepNum}>Step 02</b>
              <span className={styles.stepText}>
                <strong className={styles.stepTitle}>Choose toppings</strong>
                <small className={styles.stepDesc}>They settle onto your pie with one satisfying tap.</small>
              </span>
            </li>
            <li className={styles.howItem}>
              <b className={styles.stepNum}>Step 03</b>
              <span className={styles.stepText}>
                <strong className={styles.stepTitle}>Place the order</strong>
                <small className={styles.stepDesc}>Live price, no forms to wade through.</small>
              </span>
            </li>
          </ol>
        </div>
      </section>

      <section id="builder" className={styles.ssrBuilder}>
        <div className={styles.ssrCopy}>
          <NeonSectionHeading eyebrow="SSR snapshot" heading="The" accent="builder" />
          <p className={styles.ssrCopyText}>This server-rendered route composes the same custom elements without sending any interactive JavaScript.</p>
          <div className={styles.ssrBtn}>
            <NeonButton href="/client" size="lg">Open interactive builder</NeonButton>
          </div>
        </div>
        <NeonCard padding="lg">
          <div className={styles.ssrControls}>
            <span className={styles.ssrPill}><NeonPill active label="12 inch" /></span>
            <span className={styles.ssrPill}><NeonPill active label="Classic" /></span>
          </div>
          <NeonPizza toppings="Pepperoni|Mushroom|Basil|Olive" />
          <p className={styles.serverNote}>Rendered on the server</p>
        </NeonCard>
      </section>

      <section id="pies" className={styles.pies}>
        <NeonSectionHeading heading="House pies" />
        <p className={styles.piesText}>One tap loads a classic into the client-side builder. Change anything you like from there.</p>
        <div className={styles.presetGrid}>
          <NeonPresetCard name="Margherita" description="Tomato, fior di latte, basil" price="€11.00" toppings="Mozzarella|Basil" />
          <NeonPresetCard name="Diavola" description="Tomato, pepperoni, chilli" price="€14.00" toppings="Pepperoni|Chilli|Mozzarella" />
          <NeonPresetCard name="Garden" description="Mushroom, olive, onion, basil" price="€13.00" toppings="Mushroom|Olive|Red onion|Basil" />
        </div>
      </section>

      <section className={styles.reviews}>
        <div className={styles.reviewsInner}>
          <NeonSectionHeading inverse heading="Guest love" accent="♥" />
          <div className={styles.reviewGrid}>
            <NeonReviewCard name="Marco R." role="Regular · since 2023" quote="Dragged extra basil on at midnight. Still blistered and hot in fourteen minutes — exactly how I built it." />
            <NeonReviewCard name="Giulia T." role="Via Roma local" quote="The builder is stupid simple. My Diavola landed with every topping where I dropped it." />
            <NeonReviewCard name="Luca B." role="Delivery inside 4 km" quote="Stuffed crust changed my life. One tap loads the house Margherita and I tweak from there." />
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <NeonSectionHeading heading="Get one" accent="in the oven" />
          <p className={styles.footerText}>Via Roma 14 · Open 12:00 — 23:00</p>
        </div>
        <NeonButton href="#builder" size="lg">Order now →</NeonButton>
      </footer>
    </main>
  );
}
