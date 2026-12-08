// ═══════════════════════════════════════════════════════════
//  SEO registry — single source for every indexable URL.
//  Used by <Seo> at runtime and by plugins/seo.js at build time
//  (static per-route HTML, sitemap.xml, llms-full.txt).
//  Plain JS only: this module is imported by Node during the build.
// ═══════════════════════════════════════════════════════════
import { BRAND, LOCAL, SERVICES, SERVICE_FAQS, FAQS, TEAM, PARENT_SERVICES } from '../utils/constants.js'
import { articles } from '../data/articles.js'

export const SITE_URL = BRAND.website
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`
export const OG_IMAGE_ALT = `${BRAND.name} logo — tax, GST and business compliance consultants at SF-57, Ansal Fortune, Sector 18, Noida, founded by CA Sakshi Yadav.`
export const TWITTER_IMAGE = `${SITE_URL}/twitter-card.jpg`
export const LOGO_IMAGE = `${SITE_URL}/logo.png`
export const LOGO_LOCKUP = `${SITE_URL}/logo-full.png`

// Every way people search for or write the firm's name — used in schema.org alternateName
export const BRAND_ALIASES = [
  'AIO Tax',
  'AIOTaxSolutions',
  'AIO Tax Solutions Noida',
  'AIO Tax Solution',
  'AIO Tax Consultants',
  'AIO Tax Solutions Sector 18 Noida',
  'AIO Tax Solutions by CA Sakshi Yadav',
]

export const absolute = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`)

const ORG_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#founder`
const WEBSITE_ID = `${SITE_URL}/#website`

const founder = TEAM[0]
const sameAs = Object.values(BRAND.social).filter(Boolean)

// Where the practice works: its own neighbourhood first, then the city, district and region
const AREA_SERVED = [
  { '@type': 'Place', name: LOCAL.neighbourhood },
  { '@type': 'City', name: 'Noida' },
  { '@type': 'AdministrativeArea', name: `${LOCAL.district} district` },
  ...LOCAL.nearbySectors.map((name) => ({ '@type': 'Place', name: `${name}, Noida` })),
  ...LOCAL.nearbyTowns.map((name) => ({ '@type': 'City', name })),
  { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
  { '@type': 'State', name: 'Uttar Pradesh' },
  { '@type': 'Country', name: 'India' },
]

const ORG_KEYWORDS = [
  'tax consultant in Sector 18 Noida', 'best tax consultant in Noida', 'tax consultant near Noida Sector 18 metro',
  'tax consultant near Atta Market Noida', 'tax consultant in Gautam Buddh Nagar', 'income tax consultant Noida',
  'ITR filing Noida', 'GST consultant Noida', 'GST registration Noida', 'OPC registration Noida',
  'One Person Company registration Noida', 'company registration Noida', 'LLP registration Noida', 'ROC compliance Noida',
  'TDS return filing Noida', 'CA near me Noida', 'CA Sakshi Yadav', 'AIO Tax Solutions',
].join(', ')

// ─── Sitewide graph (injected once into every page's <head>) ──
export const siteGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['AccountingService', 'ProfessionalService'],
      '@id': ORG_ID,
      name: BRAND.name,
      legalName: BRAND.legalName,
      alternateName: BRAND_ALIASES,
      description: BRAND.description,
      slogan: BRAND.tagline,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: LOGO_IMAGE,
        contentUrl: LOGO_IMAGE,
        width: 512,
        height: 512,
        caption: `${BRAND.name} logo`,
      },
      image: [OG_IMAGE, LOGO_LOCKUP, LOGO_IMAGE],
      telephone: BRAND.phoneE164,
      email: BRAND.email,
      priceRange: '₹₹',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Bank Transfer, UPI, Cheque',
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${BRAND.address.line1}, ${BRAND.address.line2}`,
        addressLocality: BRAND.address.city,
        addressRegion: BRAND.address.state,
        postalCode: BRAND.address.pincode,
        addressCountry: BRAND.address.countryCode,
      },
      location: {
        '@type': 'Place',
        name: `${BRAND.name} — ${BRAND.address.line1}, ${LOCAL.neighbourhood}`,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${LOCAL.district}, ${BRAND.address.state}` },
      },
      keywords: ORG_KEYWORDS,
      knowsLanguage: ['en', 'hi'],
      geo: { '@type': 'GeoCoordinates', latitude: BRAND.geo.lat, longitude: BRAND.geo.lng },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND.mapsQuery)}`,
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: BRAND.hoursSpec.days,
        opens: BRAND.hoursSpec.opens,
        closes: BRAND.hoursSpec.closes,
      }],
      areaServed: AREA_SERVED,
      contactPoint: [{
        '@type': 'ContactPoint',
        telephone: BRAND.phoneE164,
        email: BRAND.email,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      }],
      founder: { '@id': PERSON_ID },
      employee: { '@id': PERSON_ID },
      brand: { '@type': 'Brand', name: BRAND.name, slogan: BRAND.tagline, logo: LOGO_IMAGE },
      knowsAbout: [
        'Income Tax Return Filing', 'Tax Planning', 'GST Registration', 'GST Returns', 'GST Advisory',
        'TDS Compliance', 'Tax Audit', 'Statutory Audit', 'Internal Audit', 'Company Incorporation',
        'One Person Company (OPC) Registration', 'LLP Registration', 'ROC Compliance', 'Accounting and Bookkeeping', 'Project Reports', 'CMA Data',
        'CA Certification', 'Form 15CA 15CB', 'Capital Gains Tax', 'F&O Taxation', 'Trademark Registration',
        'MSME Udyam Registration', 'FSSAI Registration', 'Import Export Code', 'PF and ESIC Compliance',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Tax, GST & Business Compliance Services',
        itemListElement: PARENT_SERVICES.map((s) => ({
          '@type': 'OfferCatalog',
          name: s.title,
          itemListElement: s.subcategories.map((sub) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: sub.name },
          })),
        })),
      },
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: founder.name.replace(/^CA\s+/, ''),
      alternateName: [founder.name, `${founder.name}, ${BRAND.name}`],
      honorificPrefix: 'CA',
      jobTitle: `${founder.role}, ${BRAND.name}`,
      hasOccupation: { '@type': 'Occupation', name: 'Chartered Accountant', occupationLocation: { '@type': 'City', name: 'Noida' } },
      description: founder.description,
      url: `${SITE_URL}/about`,
      mainEntityOfPage: `${SITE_URL}/about`,
      worksFor: { '@id': ORG_ID },
      affiliation: { '@id': ORG_ID },
      memberOf: { '@id': ORG_ID },
      workLocation: { '@type': 'Place', name: BRAND.addressText },
      telephone: BRAND.phoneE164,
      email: BRAND.email,
      knowsLanguage: ['en', 'hi'],
      nationality: { '@type': 'Country', name: 'India' },
      ...(founder.image ? { image: founder.image.startsWith('http') ? founder.image : `${SITE_URL}${founder.image}` } : {}),
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Professional Qualification',
        name: 'Chartered Accountant',
      },
      knowsAbout: founder.expertise,
      ...(founder.linkedin ? { sameAs: [founder.linkedin] } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: BRAND.name,
      alternateName: BRAND_ALIASES.slice(0, 4),
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-IN',
    },
  ],
})

// ─── Schema builders ─────────────────────────────────────────
export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absolute(item.path),
  })),
})

const webPage = (type, path, title, description) => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${absolute(path)}#webpage`,
  url: absolute(path),
  name: title,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': ORG_ID },
  inLanguage: 'en-IN',
})

// ─── Route definitions ───────────────────────────────────────
const KEYWORDS_BASE = 'AIO Tax Solutions, AIO Tax Solutions Noida, AIOTaxSolutions, CA Sakshi Yadav, Sakshi Yadav AIO Tax Solutions, tax consultant in Noida, tax consultant in Sector 18 Noida, best tax consultant in Sector 18 Noida, tax consultant near Atta Market, CA near me Noida, tax consultant Gautam Buddh Nagar, tax consultant Delhi NCR'

const staticRoutes = {
  '/': {
    title: `${BRAND.name} | Tax, GST & Compliance Consultants in Sector 18, Noida`,
    description: `${BRAND.name}, Ansal Fortune, Sector 18, Noida — founded by CA Sakshi Yadav. ITR filing, GST, TDS, OPC & company registration, ROC compliance. Call ${BRAND.phone}.`,
    keywords: `${KEYWORDS_BASE}, income tax return filing Noida, GST registration Noida, OPC registration Noida, One Person Company registration, company registration Noida, ROC compliance, TDS return filing, tax audit Noida`,
    changefreq: 'weekly',
    priority: '1.0',
    jsonLd: () => [
      {
        ...webPage('WebPage', '/', staticRoutes['/'].title, staticRoutes['/'].description),
        mainEntity: { '@id': ORG_ID },
        primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE, width: 1200, height: 630 },
      },
      faqSchema(FAQS),
    ],
  },
  '/about': {
    title: `About ${BRAND.name} | Founded by CA Sakshi Yadav, Sector 18 Noida`,
    description: `Meet CA Sakshi Yadav, founder of ${BRAND.name} — an all-in-one tax, GST and business compliance practice at Ansal Fortune, Sector 18, Noida.`,
    keywords: `${KEYWORDS_BASE}, about AIO Tax Solutions, founder of AIO Tax Solutions, CA Sakshi Yadav Noida`,
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumb: [{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }],
    jsonLd: () => [{ ...webPage('AboutPage', '/about', staticRoutes['/about'].title, staticRoutes['/about'].description), mainEntity: { '@id': PERSON_ID } }],
  },
  '/contact': {
    title: `Contact ${BRAND.name} | Tax Consultants, Sector 18 Noida`,
    description: `Visit ${BRAND.name} at ${BRAND.addressText}. Call or WhatsApp ${BRAND.phone} or email ${BRAND.email}. Open ${BRAND.hours}.`,
    keywords: `${KEYWORDS_BASE}, tax consultant office Sector 18 Noida, Ansal Fortune Noida, tax consultant near me Noida, CA near Sector 18 metro station`,
    changefreq: 'yearly',
    priority: '0.8',
    breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }],
    jsonLd: () => [{ ...webPage('ContactPage', '/contact', staticRoutes['/contact'].title, staticRoutes['/contact'].description), mainEntity: { '@id': ORG_ID } }],
  },
  '/blog': {
    title: `Tax, GST & Compliance Insights | ${BRAND.name}`,
    description: `Plain-English guides on income tax, GST, TDS and business registration in India — prepared by ${BRAND.name}, Sector 18, Noida.`,
    keywords: 'income tax guide India, GST guide, TDS rates, old vs new tax regime, ITR filing guide, business structure India',
    changefreq: 'weekly',
    priority: '0.7',
    breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Insights', path: '/blog' }],
    jsonLd: () => [{
      ...webPage('CollectionPage', '/blog', staticRoutes['/blog'].title, staticRoutes['/blog'].description),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(`/blog/${a.slug}`), name: a.title })),
      },
    }],
  },
  '/privacy-policy': {
    title: `Privacy Policy | ${BRAND.name}`,
    description: `How ${BRAND.name} collects, uses and protects personal data, in line with the Digital Personal Data Protection Act, 2023.`,
    changefreq: 'yearly',
    priority: '0.3',
    breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }],
  },
  '/terms-conditions': {
    title: `Terms of Use & Disclaimer | ${BRAND.name}`,
    description: `Terms governing the use of the ${BRAND.name} website, including the disclaimer on information provided.`,
    changefreq: 'yearly',
    priority: '0.3',
    breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Terms', path: '/terms-conditions' }],
  },
}

const serviceRoute = (service) => {
  const path = `/services/${service.slug}`
  const faqs = SERVICE_FAQS[service.slug] || []
  const description = `${service.shortDesc} ${BRAND.name}, Sector 18, Noida — serving Delhi NCR and clients across India.`
  return {
    title: `${service.title} in Noida | ${BRAND.name}`,
    description,
    keywords: `${service.title} Noida, ${service.shortTitle} consultant Noida, ${service.title} Sector 18 Noida, ${service.services.slice(0, 4).join(', ')}, ${KEYWORDS_BASE}`,
    changefreq: 'monthly',
    priority: '0.9',
    breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Services', path: '/#services' }, { name: service.title, path }],
    jsonLd: () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${absolute(path)}#service`,
        name: service.title,
        serviceType: service.shortTitle,
        description: service.overview,
        url: absolute(path),
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'Place', name: LOCAL.neighbourhood }, { '@type': 'City', name: 'Noida' }, { '@type': 'AdministrativeArea', name: `${LOCAL.district} district` }, { '@type': 'City', name: 'Greater Noida' }, { '@type': 'City', name: 'Greater Noida West (Noida Extension)' }, { '@type': 'City', name: 'Ghaziabad' }, { '@type': 'AdministrativeArea', name: 'Delhi NCR' }, { '@type': 'Country', name: 'India' }],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: service.title,
          itemListElement: service.services.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        },
      },
      ...(faqs.length ? [faqSchema(faqs)] : []),
    ],
  }
}

const articleRoute = (article) => {
  const path = `/blog/${article.slug}`
  return {
    // Long headlines drop the brand suffix so search results don't truncate the topic
    title: article.title.length > 62 ? article.title : `${article.title} | ${BRAND.name}`,
    description: article.excerpt,
    keywords: `${article.category}, ${article.title}`,
    image: article.image,
    ogType: 'article',
    changefreq: 'monthly',
    priority: '0.6',
    lastmod: article.updated || article.isoDate,
    breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Insights', path: '/blog' }, { name: article.title, path }],
    jsonLd: () => [{
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${absolute(path)}#article`,
      headline: article.title,
      description: article.excerpt,
      image: [article.image],
      datePublished: article.isoDate,
      dateModified: article.updated || article.isoDate,
      articleSection: article.category,
      inLanguage: 'en-IN',
      mainEntityOfPage: absolute(path),
      author: { '@id': ORG_ID, '@type': 'Organization', name: BRAND.name, url: `${SITE_URL}/` },
      publisher: { '@id': ORG_ID },
    }],
  }
}

const notFound = {
  title: `Page Not Found | ${BRAND.name}`,
  description: 'The page you are looking for does not exist.',
  noindex: true,
}

// path → resolved meta
const registry = new Map()
Object.entries(staticRoutes).forEach(([path, def]) => registry.set(path, def))
SERVICES.forEach((s) => registry.set(`/services/${s.slug}`, serviceRoute(s)))
articles.forEach((a) => registry.set(`/blog/${a.slug}`, articleRoute(a)))

export const ROUTES = [...registry.keys()]

export function getRouteMeta(path) {
  const def = registry.get(path) || notFound
  const jsonLd = [
    ...(def.jsonLd ? def.jsonLd() : []),
    ...(def.breadcrumb ? [breadcrumbSchema(def.breadcrumb)] : []),
  ]
  return {
    path,
    title: def.title,
    description: def.description,
    keywords: def.keywords,
    canonical: def.noindex ? null : absolute(path),
    image: def.image || OG_IMAGE,
    imageAlt: def.image ? def.title : OG_IMAGE_ALT,
    twitterImage: def.image || TWITTER_IMAGE,
    ogType: def.ogType || 'website',
    noindex: !!def.noindex,
    changefreq: def.changefreq,
    priority: def.priority,
    lastmod: def.lastmod,
    jsonLd,
  }
}

// Ordered list of head tags — rendered by <Seo> (React) and serialised by the build plugin
export function headTags(meta) {
  const robots = meta.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  const tags = [
    { tag: 'meta', attrs: { name: 'description', content: meta.description } },
    meta.keywords && { tag: 'meta', attrs: { name: 'keywords', content: meta.keywords } },
    { tag: 'meta', attrs: { name: 'robots', content: robots } },
    meta.canonical && { tag: 'link', attrs: { rel: 'canonical', href: meta.canonical } },
    meta.canonical && { tag: 'link', attrs: { rel: 'alternate', hrefLang: 'en-IN', href: meta.canonical } },
    meta.canonical && { tag: 'link', attrs: { rel: 'alternate', hrefLang: 'x-default', href: meta.canonical } },
    { tag: 'meta', attrs: { property: 'og:type', content: meta.ogType } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: BRAND.name } },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'en_IN' } },
    { tag: 'meta', attrs: { property: 'og:title', content: meta.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
    meta.canonical && { tag: 'meta', attrs: { property: 'og:url', content: meta.canonical } },
    { tag: 'meta', attrs: { property: 'og:image', content: meta.image } },
    { tag: 'meta', attrs: { property: 'og:image:secure_url', content: meta.image } },
    meta.image === OG_IMAGE && { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/jpeg' } },
    meta.image === OG_IMAGE && { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    meta.image === OG_IMAGE && { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    meta.image === OG_IMAGE && { tag: 'link', attrs: { rel: 'image_src', href: OG_IMAGE } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: meta.imageAlt } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: meta.title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: meta.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: meta.twitterImage } },
    { tag: 'meta', attrs: { name: 'twitter:image:alt', content: meta.imageAlt } },
  ]
  return tags.filter(Boolean)
}
