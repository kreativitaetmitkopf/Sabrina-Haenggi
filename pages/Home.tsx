import React, { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { CheckCircle2, Heart, Clock, Phone, MapPin, AlertCircle, ChevronDown, Facebook, MessageCircle, ArrowRight, LifeBuoy } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../constants';
import { SEO } from '../components/SEO';
import profileImage from '../assets/Über Sabrina Website.jpg.jpeg';
import heroImage from '../assets/hero-sabrina.webp';
import angehoerigenImage from '../assets/angehoerige.webp';
import newsKursImage from '../assets/news-kurs.webp';
import newsGuetzliImage from '../assets/news-guetzli.webp';
import newsBaselImage from '../assets/news-basel.webp';
import wochenblattImage from '../assets/wochenblatt-brigitte-sabrina.webp';
import { Language, TRANSLATIONS } from '../lib/translations';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const firstSegment = location.pathname.split('/')[1];
  const currentLang: Language = (firstSegment === 'de' || firstSegment === 'es' || firstSegment === 'en') ? firstSegment : 'en';
  const t = TRANSLATIONS[currentLang];

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalBusiness", "LocalBusiness"],
        "@id": "https://www.pflegeunterpalmen.com/#business",
        "name": "Pflege unter Palmen",
        "alternateName": ["Pflege unter Palmen Lanzarote", "Sabrina Hänggi – Pflege auf Lanzarote"],
        "description": t.meta.home.description,
        "url": `https://www.pflegeunterpalmen.com/${currentLang}`,
        "image": "https://www.pflegeunterpalmen.com/og-image.jpg",
        "logo": "https://www.pflegeunterpalmen.com/favicon.jpg",
        "telephone": SITE_CONFIG.phone,
        "email": SITE_CONFIG.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Calle la Rosa 14",
          "addressLocality": "Tahíche",
          "addressRegion": "Las Palmas",
          "postalCode": "35508",
          "addressCountry": "ES"
        },
        "geo": { "@type": "GeoCoordinates", "latitude": 28.995, "longitude": -13.59 },
        "areaServed": { "@type": "Place", "name": "Lanzarote, Islas Canarias" },
        "knowsLanguage": ["de", "es"],
        "priceRange": "$$",
        "sameAs": [SITE_CONFIG.facebookUrl, "https://www.facebook.com/profile.php?id=61595177554743"],
        "founder": {
          "@type": "Person",
          "name": "Sabrina Hänggi",
          "jobTitle": "Dipl. Pflegefachfrau HF",
          "knowsLanguage": ["de", "es"]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": t.faq.items.map(f => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": { "@type": "Answer", "text": f.answer }
        }))
      }
    ]
  };

  const formatHeroTitle = (text: string) => {
    return { 
      __html: text
        .replace('{br}', '<br/>')
        .replace('{spanStart}', '<span class="text-primary">')
        .replace('{spanEnd}', '</span>') 
    };
  };

  const formatFamiliesTitle = (text: string) => {
    return { 
      __html: text
        .replace('{spanStart}', '<span class="text-primary underline decoration-accent decoration-4 underline-offset-8">')
        .replace('{spanEnd}', '</span>') 
    };
  };

  const formatP2Desc = (text: string) => {
    return { __html: text.replace('{email}', SITE_CONFIG.email) };
  };

  const formatImpDesc1 = (text: string) => {
    return { __html: text };
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      <SEO 
        title={t.meta.home.title}
        description={t.meta.home.description}
        schema={localBusinessSchema}
      />

      {/* Floating WhatsApp Button */}
      <a 
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
        aria-label="WhatsApp Nachricht senden"
      >
        <MessageCircle size={32} />
      </a>
      
      {/* Hero Section */}
      <section className="relative bg-white pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden border-b border-gray-100" id="hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Side */}
            <div className="relative z-10 order-2 lg:order-1">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-bold mb-6">
                {t.home.badge}
              </div>
              <h1 
                className="text-4xl lg:text-6xl xl:text-7xl font-black text-dark tracking-tight leading-[1.1] mb-6"
                dangerouslySetInnerHTML={formatHeroTitle(t.home.heroTitle)}
              />
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg font-medium">
                {t.home.heroDesc}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => navigate(`/${currentLang}/downloads`)} className="shadow-xl shadow-primary/20 bg-primary hover:bg-blue-600">
                  {t.home.ctaChecklist}
                </Button>
                <Button size="lg" variant="outline" className="border-gray-200 text-dark hover:bg-gray-50" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
                  {t.home.ctaConsultation}
                </Button>
              </div>
              
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center overflow-hidden">
                       <Heart size={16} className="text-primary fill-primary" />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-bold text-gray-500">
                  {t.home.experienceBadge}
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative order-1 lg:order-2">
              <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] rotate-3 blur-2xl"></div>
              <div className="relative">
                <div className="relative bg-white p-3 rounded-[3rem] shadow-2xl border border-gray-100">
                  <img 
                    src={heroImage} 
                    alt="Sabrina Hänggi" 
                    className="rounded-[2.5rem] w-full h-[400px] lg:h-[600px] object-cover shadow-inner bg-primary/10" 
                    width={1200}
                    height={1600}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                  {/* Floating Badge */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-gray-50 max-w-[200px] animate-pulse">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-2xl bg-accent/20 flex items-center justify-center">
                        <Heart className="text-accent fill-accent" size={20} />
                      </div>
                      <span className="font-black text-dark text-lg italic">{t.home.floatingBadgeText}</span>
                    </div>
                    <p className="text-xs text-gray-500 font-bold leading-tight uppercase">{t.home.floatingBadgeDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Subtle Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -z-10 skew-x-12 transform origin-top-right"></div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-dark mb-2">{t.home.servicesTitle}</h2>
            <h3 className="text-xl font-semibold text-primary mb-4">{t.home.servicesSubtitle}</h3>
            <p className="text-gray-600 text-lg">
              {t.home.servicesDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full group" id="service-mobile">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Heart className="text-primary w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">{t.home.mobileTitle}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {t.home.mobileDesc}
              </p>
              <div className="mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t.home.typicalServices}</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {t.home.mobileServices.map(item => (
                  <li key={item} className="flex items-start text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="primary" size="lg" className="w-full" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
                {t.home.ctaInquire}
              </Button>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-10 border-2 border-primary/10 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col group" id="service-wg">
               <div className="absolute top-0 right-0 bg-yellow-400 text-dark text-[10px] font-black px-4 py-2 rounded-bl-2xl uppercase tracking-widest flex items-center">
                  <AlertCircle size={12} className="mr-1" />
                  {t.home.wgStatus}
               </div>
              <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Clock className="text-yellow-600 w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-2">{t.home.wgTitle}</h3>
               <p className="text-gray-600 mb-8 leading-relaxed flex-grow">
                {t.home.wgDesc}
              </p>
              <ul className="space-y-4 mb-10">
                {t.home.wgServices.map(item => (
                  <li key={item} className="flex items-start text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="lg" className="w-full border-primary text-primary hover:bg-primary hover:text-white" onClick={() => navigate(`/${currentLang}/warteliste`)}>
                {t.home.ctaWg}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* NOTFALLFIT – Erste-Hilfe-Kurse */}
      <section id="notfallfit" className="py-20 bg-white border-t border-gray-100 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-red-100/60 rounded-[3rem] -rotate-2"></div>
              <img
                src={newsKursImage}
                alt={t.home.nfImageAlt}
                className="relative rounded-[2.5rem] w-full h-80 lg:h-[460px] object-cover object-[center_32%] shadow-2xl"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 border border-red-100 rounded-full text-sm font-bold mb-6">
                <LifeBuoy size={16} /> {t.home.nfKicker}
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-dark mb-6 leading-tight">{t.home.nfTitle}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{t.home.nfDesc}</p>
              <ul className="space-y-3 mb-8">
                {t.home.nfPoints.map((p: string) => (
                  <li key={p} className="flex items-start text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="font-medium">{p}</span>
                  </li>
                ))}
              </ul>
              <blockquote className="border-l-4 border-red-200 pl-5 mb-8 text-gray-700 italic">
                {t.home.nfQuote}
                <footer className="not-italic text-sm text-gray-500 mt-2">{t.home.nfQuoteBy}</footer>
              </blockquote>
              <a
                href="https://notfallfit.es/?utm_source=pflegeunterpalmen&utm_medium=website&utm_campaign=notfallfit-bereich"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center px-8 py-4 rounded-2xl bg-red-600 text-white font-bold shadow-lg hover:bg-red-700 transition-colors"
              >
                {t.home.nfCta} <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* For Families Section */}
      <section id="families" className="py-20 bg-white border-y border-gray-100 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <div className="relative group">
                  <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] rotate-2 group-hover:rotate-1 transition-transform"></div>
                  <div className="relative bg-white p-3 rounded-[2.5rem] shadow-2xl">
                    <img 
                      src={angehoerigenImage} 
                      alt="Pair by the sea" 
                      className="rounded-[2rem] h-96 w-full object-cover" 
                      loading="lazy" 
                    />
                  </div>
               </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-dark mb-2">{t.home.familiesHeading}</h2>
              <p className="text-sm text-gray-500 mb-6 font-medium">{t.home.familiesSubheading}</p>
              <h3 
                className="text-4xl font-extrabold text-dark mb-8 leading-tight"
                dangerouslySetInnerHTML={formatFamiliesTitle(t.home.familiesTitle)}
              />
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {t.home.familiesDesc}
              </p>
              
              <div className="mb-10">
                <Button 
                  size="lg" 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}
                  className="shadow-lg group"
                >
                  {t.home.ctaCallback}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="space-y-10">
                {t.home.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-md shrink-0 border border-gray-100 font-bold text-primary group-hover:bg-primary group-hover:text-white transition-colors">{idx + 1}</div>
                    <div>
                      <h5 className="font-bold text-xl text-dark mb-1">{step.title}</h5>
                      <p className="text-gray-600">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background scroll-mt-28">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-10 border-8 border-white shadow-2xl ring-1 ring-gray-100">
                 <img 
                  src={profileImage} 
                  alt="Sabrina Hänggi" 
                  className="w-full h-full object-cover" 
                  loading="lazy"
                 />
            </div>
            <h2 className="text-4xl font-bold text-dark mb-4">{t.home.aboutTitle}</h2>
            <p className="text-2xl text-primary font-semibold mb-8 italic">{t.home.aboutMotto}</p>
            <p className="text-gray-600 text-lg leading-relaxed mb-12 max-w-3xl mx-auto">
                {t.home.aboutDesc}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {t.home.stats.map(stat => (
                  <div key={stat.label} className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <div className="font-black text-3xl text-dark mb-1">{stat.value}</div>
                    <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{stat.label}</div>
                  </div>
                ))}
            </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-24 bg-white scroll-mt-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-dark mb-4 uppercase tracking-widest">{t.home.newsTitle}</h2>
            <h3 className="text-xl font-semibold text-primary mb-6">{t.home.newsSubtitle}</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              {t.home.newsDesc1}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              {t.home.newsDesc2}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 items-start">
             {/* Facebook Card 1 */}
             <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow cursor-pointer" onClick={() => window.open('https://www.facebook.com/sabrina.haenggi/posts/10246779336606664', '_blank')}>
                <div className="p-6 flex items-center gap-4 border-b border-gray-50">
                   <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100">
                      <img src={profileImage} alt="Sabrina Hänggi" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <h4 className="font-bold text-dark">Sabrina Hänggi</h4>
                      <p className="text-xs text-gray-400">{t.home.fbCardPostText}</p>
                   </div>
                   <Facebook className="ml-auto text-[#1877F2]" size={20} />
                </div>
                <div className="p-6 flex-grow">
                   <p className="text-gray-600 line-clamp-4 mb-4">
                      {t.home.fbPosts[0]}
                   </p>
                   <div className="w-full h-48 bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden">
                      <img src={newsKursImage} alt="Sabrina Hänggi im Erste-Hilfe-Kurs NOTFALLFIT" className="w-full h-full object-cover object-[center_32%]" loading="lazy" />
                   </div>
                </div>
                <div className="p-6 pt-0 mt-auto">
                   <div className="text-primary font-bold text-sm flex items-center">
                      {t.home.fbCardReadText} <ArrowRight size={16} className="ml-2" />
                   </div>
                </div>
             </div>

             {/* Facebook Card 2 */}
             <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow cursor-pointer" onClick={() => window.open('https://www.facebook.com/sabrina.haenggi/posts/10246686218518770', '_blank')}>
                <div className="p-6 flex items-center gap-4 border-b border-gray-50">
                   <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100">
                      <img src={profileImage} alt="Sabrina Hänggi" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <h4 className="font-bold text-dark">Sabrina Hänggi</h4>
                      <p className="text-xs text-gray-400">{t.home.fbCardPostText}</p>
                   </div>
                   <Facebook className="ml-auto text-[#1877F2]" size={20} />
                </div>
                <div className="p-6 flex-grow">
                   <p className="text-gray-600 line-clamp-4 mb-4">
                      {t.home.fbPosts[1]}
                   </p>
                   <div className="w-full h-48 bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden">
                      <img src={newsGuetzliImage} alt="Weihnachtsguetzli backen mit Grossvater" className="w-full h-full object-cover" loading="lazy" />
                   </div>
                </div>
                <div className="p-6 pt-0 mt-auto">
                   <div className="text-primary font-bold text-sm flex items-center">
                      {t.home.fbCardReadText} <ArrowRight size={16} className="ml-2" />
                   </div>
                </div>
             </div>

             {/* Facebook Card 3 */}
             <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow cursor-pointer" onClick={() => window.open('https://www.facebook.com/sabrina.haenggi/posts/10246597779187842', '_blank')}>
                <div className="p-6 flex items-center gap-4 border-b border-gray-50">
                   <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100">
                      <img src={profileImage} alt="Sabrina Hänggi" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <h4 className="font-bold text-dark">Sabrina Hänggi</h4>
                      <p className="text-xs text-gray-400">{t.home.fbCardPostText}</p>
                   </div>
                   <Facebook className="ml-auto text-[#1877F2]" size={20} />
                </div>
                <div className="p-6 flex-grow">
                   <p className="text-gray-600 line-clamp-4 mb-4">
                      {t.home.fbPosts[2]}
                   </p>
                   <div className="w-full h-48 bg-gray-50 rounded-2xl flex items-center justify-center overflow-hidden">
                      <img src={newsBaselImage} alt="Sabrina Hänggi mit ihren Grosseltern auf dem Basler Weihnachtsmarkt" className="w-full h-full object-cover object-[center_65%]" loading="lazy" />
                   </div>
                </div>
                <div className="p-6 pt-0 mt-auto">
                   <div className="text-primary font-bold text-sm flex items-center">
                      {t.home.fbCardReadText} <ArrowRight size={16} className="ml-2" />
                   </div>
                </div>
             </div>
          </div>

          {/* Wochenblatt – Advertorial Ausgabe 481 (ab 17.12.2026) */}
          <a
            href={SITE_CONFIG.wochenblattArtikelUrl}
            target="_blank"
            rel="noopener"
            className="group mb-16 flex flex-col sm:flex-row items-center gap-6 rounded-3xl border border-accent/40 bg-accent/10 p-8 hover:shadow-xl transition-shadow"
          >
            <img
              src={wochenblattImage}
              alt="Brigitte und Sabrina Hänggi im Gespräch"
              className="w-full sm:w-64 h-52 sm:h-44 shrink-0 rounded-2xl object-cover object-center shadow"
              loading="lazy"
            />
            <div className="flex-grow text-center sm:text-left">
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">{t.home.pressKicker}</div>
              <h4 className="text-xl font-bold text-dark mb-1">{t.home.pressTitle}</h4>
              <p className="text-gray-600">{t.home.pressText}</p>
            </div>
            <div className="text-primary font-bold flex items-center whitespace-nowrap">
              {t.home.pressCta} <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Button size="lg" className="bg-[#1877F2] hover:bg-[#166fe5] px-10 border-none" onClick={() => window.open(SITE_CONFIG.facebookUrl, '_blank')}>
              <Facebook className="mr-2 h-5 w-5" />
              {t.home.fbFollow}
            </Button>
            <Button size="lg" className="bg-[#25D366] text-white hover:bg-green-600 px-10 border-none" onClick={() => window.open(SITE_CONFIG.whatsappUrl, '_blank')}>
              <MessageCircle className="mr-2 h-5 w-5" />
              {t.home.whatsappMessage}
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-dark rounded-[3rem] shadow-2xl overflow-hidden border border-white/5">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="p-10 lg:p-16 text-white bg-gradient-to-br from-dark to-blue-900/50">
                        <h2 className="text-4xl font-bold mb-8">{t.home.contactTitle}</h2>
                        <p className="text-gray-400 text-lg mb-12 leading-relaxed">{t.home.contactDesc}</p>
                        
                        <div className="space-y-6 mb-12">
                            <a href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`} className="flex items-center group">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mr-6 group-hover:bg-primary transition-all duration-300">
                                    <Phone className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">{t.home.contactTelLabel}</div>
                                    <div className="text-2xl font-black">{SITE_CONFIG.phone}</div>
                                </div>
                            </a>
                            <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center group">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mr-6 group-hover:bg-[#25D366] transition-all duration-300">
                                    <MessageCircle className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">{t.home.contactWaLabel}</div>
                                    <div className="text-2xl font-black text-[#25D366]">{t.home.contactWaStatus}</div>
                                </div>
                            </a>
                        </div>

                        <div className="flex items-center border-t border-white/10 pt-8">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mr-6">
                                <MapPin className="w-6 h-6 text-gray-400" />
                            </div>
                            <div>
                                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">{t.home.contactLocationLabel}</div>
                                <div className="text-lg font-bold italic text-gray-300">Lanzarote</div>
                            </div>
                        </div>
                    </div>
                    <div className="p-10 lg:p-16 bg-white">
                        <div className="text-center mb-10">
                            <h3 className="text-3xl font-bold text-dark mb-2">{t.home.contactFormTitle}</h3>
                            <p className="text-gray-500">{t.home.contactFormSubtitle}</p>
                        </div>
                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert(t.home.contactSuccessMsg); }}>
                            <div className="space-y-4">
                                <input type="text" placeholder={t.home.contactFormName} className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white transition-colors" required />
                                <input type="tel" placeholder={t.home.contactFormPhone} className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white transition-colors" required />
                                <textarea placeholder={t.home.contactFormMsg} rows={4} className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white transition-colors"></textarea>
                            </div>
                            <Button fullWidth size="lg" type="submit" className="h-16 text-lg font-bold">{t.home.contactFormSubmit}</Button>
                            
                            <div className="text-center mt-6">
                                <p className="text-sm text-gray-400 mb-4">{t.home.contactFormOr}</p>
                                <Button 
                                  variant="outline" 
                                  fullWidth 
                                  className="border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white font-bold"
                                  onClick={() => window.open(SITE_CONFIG.whatsappUrl, '_blank')}
                                >
                                  <Phone className="mr-2 w-5 h-5" />
                                  {t.home.contactFormWaCall}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-dark mb-4">{t.faq.title}</h2>
            <p className="text-gray-500 font-medium">{t.faq.subtitle}</p>
          </div>
          <div className="space-y-4">
            {t.faq.items.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className={`bg-background rounded-3xl border transition-all duration-300 ${isOpen ? 'border-primary/20 shadow-xl' : 'border-gray-50 hover:border-gray-100 shadow-sm'}`}>
                  <button onClick={() => setOpenFaqIndex(isOpen ? null : index)} className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none" aria-expanded={isOpen}>
                    <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-primary' : 'text-dark'}`}>{faq.question}</span>
                    <div className={`shrink-0 ml-4 p-2 rounded-full transition-all duration-300 ${isOpen ? 'rotate-180 bg-blue-50 text-primary' : 'bg-gray-50 text-gray-400'}`}><ChevronDown size={20} /></div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-8 pb-8 text-gray-600 leading-relaxed border-t border-gray-50 pt-6">{faq.answer}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
