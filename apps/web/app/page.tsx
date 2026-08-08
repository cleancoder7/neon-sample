import ServerLanding from './components/server-landing';
import { getLandingData } from '../lib/landing-data';

export const dynamic = 'force-dynamic';

export default async function SsrPage() {
  const data = await getLandingData();
  return <ServerLanding data={data} />;
}
