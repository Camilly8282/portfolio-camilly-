import './globals.css'

const SITE = 'https://portfolio-camilly.vercel.app/'
const base = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata = {
  metadataBase: new URL(SITE),
  title: 'Camilly Almeida — Software Developer | Full Stack | Automation & AI',
  description:
    'Portfólio de Camilly Almeida, desenvolvedora de software em Manaus. Full stack, automação de processos, integração de sistemas e inteligência artificial.',
  keywords: ['Camilly Almeida', 'desenvolvedora de software', 'full stack', 'automação', 'RPA', 'inteligência artificial', 'Manaus'],
  authors: [{ name: 'Camilly Almeida' }],
  alternates: { canonical: SITE },
  icons: { icon: `${base}/favicon.svg` },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE,
    title: 'Camilly Almeida — Software Developer',
    description: 'Eu entendo o processo antes do código. Full stack, automação e IA, de Manaus.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport = { themeColor: '#1c1612', colorScheme: 'light' }

/* Roda antes da pintura: pula o loader se já foi visto nesta sessão ou se o usuário prefere menos movimento. */
const loaderScript = `try{var d=document.documentElement;if(sessionStorage.getItem('cd-loaded')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('skip-loader')}else{d.classList.add('is-loading')}}catch(e){}`

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Camilly Almeida',
  jobTitle: 'Software Developer',
  url: SITE,
  email: 'mailto:camillyalmeida760@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Manaus', addressRegion: 'AM', addressCountry: 'BR' },
  sameAs: ['https://github.com/camilly8282', 'https://www.linkedin.com/in/camilly-vit%C3%B3ria-de-almeida-a36146305'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
