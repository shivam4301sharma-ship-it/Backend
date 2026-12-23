// Everything that is still undecided lives here. Change it, run `npm run build`, done.
const config = {
  name: 'BeSuperChild',        // Working name
  company: '',                 // Legal company name, used on the privacy and terms pages
  supportEmail: 'support@besuperchild.com',
  supportPhone: '+91 95415 31847',
  // Shown publicly on the contact page. `role` is optional, e.g. 'Design'. Names also appear on the home page.
  team: [
    { name: 'Shivam Sharma', role: '', email: '', phone: '+91 95415 31847' },
    { name: 'Jahanvi', role: '', email: 'jahanvi@besuperchild.com', phone: '+91 82229 57162' },
    { name: 'Naseebuddin', role: '', email: 'naseebuddin@besuperchild.com', phone: '+91 91158 78899' },
  ],
  appStoreUrl: '',             // Fill in at launch: store buttons replace the "coming soon" text
  playStoreUrl: '',
  waitlistEndpoint: '',        // URL that accepts a JSON POST: { email, phone }
  siteUrl: 'https://besuperchild.com', // Used for canonical links and the sitemap
};
export default config;
