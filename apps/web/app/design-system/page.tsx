import {
  NeonButton,
  NeonCard,
  NeonPill,
  NeonPizza,
  NeonSectionHeading,
  NeonStat,
} from "@repo/neon-react/server";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata = { title: "Pizzalio | React design system" };

export default function DesignSystemPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/">Pizzalio</Link>
        <span>@repo/neon-react</span>
      </header>
      <section className={styles.intro}>
        <NeonSectionHeading eyebrow="Generated React API" heading="Design system" accent="kit" />
        <p>
          These are typed React bindings generated from the framework-neutral
          Stencil source package. This page is server-rendered through the
          same React API consumed by the application.
        </p>
      </section>
      <section className={styles.grid}>
        <NeonCard padding="lg">
          <h2>Buttons</h2>
          <div className={styles.row}>
            <NeonButton>Order now</NeonButton>
            <NeonButton variant="secondary">Special pie</NeonButton>
            <NeonButton variant="outline">See menu</NeonButton>
          </div>
        </NeonCard>
        <NeonCard tone="peach" padding="lg">
          <h2>Selectors</h2>
          <div className={styles.row}>
            <NeonPill active label="12 inch" />
            <NeonPill label="Thin crust" />
            <NeonPill label="Classic" />
          </div>
        </NeonCard>
        <NeonCard padding="lg">
          <h2>Stats</h2>
          <div className={styles.stats}>
            <NeonStat value="21" label="Toppings" />
            <NeonStat value="90s" label="Oven time" />
            <NeonStat value="4km" label="Delivery" />
          </div>
        </NeonCard>
        <NeonCard tone="pink" padding="lg">
          <h2>Pizza canvas</h2>
          <NeonPizza toppings="Pepperoni|Mushroom|Basil|Olive" size="s" />
        </NeonCard>
      </section>
    </main>
  );
}
