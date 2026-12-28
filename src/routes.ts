// Single list of the site's pages. The navbar and the router both read it.
export const routes = [
  { path: '/', key: 'home', legacyHash: '#home' },
  { path: '/what-we-do', key: 'services', legacyHash: '#services' },
  { path: '/industries', key: 'industries', legacyHash: null },
  { path: '/our-work', key: 'projects', legacyHash: '#projects' },
  { path: '/insights', key: 'insights', legacyHash: null },
  { path: '/about-us', key: 'about', legacyHash: '#about' },
  { path: '/contact-us', key: 'contact', legacyHash: '#contact' },
] as const

export const contactPath = '/contact-us'
