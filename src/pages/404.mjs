import { head } from '../parts.mjs';
export default () => ({ title: 'Page not found', desc: 'Page not found', noindex: true, join: false,
  body: head('We can’t find that page', 'It may have moved, or the link may be wrong.', '<p><a class="btn sun" href="index.html">Go to the home page</a></p>') });
