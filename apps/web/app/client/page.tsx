import ClientLanding from '../components/client-landing';
import { getLandingData } from '../../lib/landing-data';

export const metadata = { title: 'Pizzalio | Client-only Stencil' };

export default async function ClientPage() {
  const data = await getLandingData();
  return <ClientLanding data={data} />;
}
