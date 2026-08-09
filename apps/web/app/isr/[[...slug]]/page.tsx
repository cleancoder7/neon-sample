import ServerLanding from '../../components/server-landing';
import { getLandingData } from '../../../lib/landing-data';
import styles from '../isr.module.css';

export const metadata = { title: 'Pizzalio | ISR snapshot' };

// Classic (non-Cache-Components) ISR: cache each rendered page for an hour,
// then regenerate it in the background on the next request past that window.
export const revalidate = 3600;

// Returning an empty array means nothing is prerendered during `next build` —
// the first visitor to any path under /isr triggers generation at request time.
export async function generateStaticParams() {
  return [];
}

// Default, but explicit: paths not covered by generateStaticParams are
// generated on demand at runtime rather than 404ing.
export const dynamicParams = true;

export default async function IsrPage() {
  const data = await getLandingData();
  const generatedAt = new Date().toISOString();

  return (
    <>
      <div className={styles.banner}>
        <strong>ISR snapshot</strong>
        <span>generated at</span>
        <time dateTime={generatedAt}>{generatedAt}</time>
        <span>· revalidates hourly</span>
      </div>
      <ServerLanding data={data} />
    </>
  );
}
