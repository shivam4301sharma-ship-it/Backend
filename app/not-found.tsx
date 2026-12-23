import Link from 'next/link';
import { PageHead } from '@/components/Parts';
import Shell from '@/components/Shell';
import c from '@/site.config';

export const metadata = { title: `Page not found | ${c.name}` };
export default function NotFound() {
  return <Shell join={false}><PageHead title="We can’t find that page" extra={<p><Link className="btn sun" href="/">Go to the home page</Link></p>}>It may have moved, or the link may be wrong.</PageHead></Shell>;
}
