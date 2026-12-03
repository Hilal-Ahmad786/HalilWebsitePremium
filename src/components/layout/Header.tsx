'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FaArrowRight, FaBars, FaChevronDown, FaPhoneAlt, FaTimes, FaWhatsapp } from 'react-icons/fa';
import { BrandMark } from '@/components/ui/BrandMark';
import { siteConfig } from '@/config/site';
import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

const services = [
  ['/hizmetler/kazali-arac-alim', 'Kazalı Araç Alımı', 'Kaza geçirmiş araçlar için hızlı değerlendirme.'],
  ['/hizmetler/hasarli-arac-alim', 'Hasarlı Araç Alımı', 'Her tür hasar için profesyonel teklif.'],
  ['/hizmetler/pert-arac-alim', 'Pert Araç Alımı', 'Sigorta çıkışlı araçlarda güvenli süreç.'],
  ['/hizmetler/hurda-arac-alim', 'Hurda Araç Alımı', 'Resmi belgeli geri dönüşüm işlemleri.'],
  ['/hizmetler/cekme-belgeli-arac-alim', 'Çekme Belgeli Araç Alımı', 'Kayıt durumuna uygun satış planı.'],
  ['/hizmetler/arizali-motor-hasarli-arac-alim', 'Arızalı ve Motor Hasarlı Araç', 'Çalışmayan araçlar için değerlendirme.'],
  ['/hizmetler/yanik-sel-hasarli-arac-alim', 'Yanık ve Sel Hasarlı Araç', 'Özel hasar türleri için ön değerlendirme.'],
];
const cities = [
  ['/istanbul-hasarli-arac-alimi', 'İstanbul'], ['/ankara-hasarli-arac-alimi', 'Ankara'], ['/izmir-hasarli-arac-alimi', 'İzmir'],
  ['/bursa-hasarli-arac-alimi', 'Bursa'], ['/antalya-hasarli-arac-alimi', 'Antalya'], ['/adana-hasarli-arac-alimi', 'Adana'],
  ['/gaziantep-hasarli-arac-alimi', 'Gaziantep'], ['/kocaeli-hasarli-arac-alimi', 'Kocaeli'], ['/mersin-hasarli-arac-alimi', 'Mersin'],
  ['/konya-hasarli-arac-alimi', 'Konya'], ['/kayseri-hasarli-arac-alimi', 'Kayseri'], ['/samsun-hasarli-arac-alimi', 'Samsun'],
  ['/eskisehir-hasarli-arac-alimi', 'Eskişehir'], ['/diyarbakir-hasarli-arac-alimi', 'Diyarbakır'], ['/sanliurfa-hasarli-arac-alimi', 'Şanlıurfa'],
];

function Mega({ kind }: { kind: 'services' | 'cities' }) {
  const [open, setOpen] = useState(false);
  const service = kind === 'services';
  const label = service ? 'Hizmetler' : 'Şehirler';
  const href = service ? '/hizmetler' : '/#sehirler';
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <div className="flex items-center">
        <Link href={href} className="py-2 text-sm font-semibold text-muted hover:text-ink">{label}</Link>
        <button type="button" aria-label={`${label} menüsünü aç`} aria-expanded={open} onClick={() => setOpen(!open)} className="ml-1 grid h-8 w-7 place-items-center rounded hover:bg-soft">
          <FaChevronDown className={`text-[10px] transition ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {open && (
        <div className={`absolute top-full z-50 pt-2 ${service ? 'left-0' : 'left-[-180px]'}`}>
          <div className={`border border-line bg-surface p-6 shadow-[0_18px_42px_rgba(22,24,23,.14)] ${service ? 'w-[650px]' : 'w-[720px]'}`}>
            {service ? (
              <div className="grid grid-cols-[1.5fr_1fr] gap-7">
                <div>
                  <p className="eyebrow">ARAÇ ALIM HİZMETLERİ</p>
                  <div className="mt-4 grid grid-cols-2 gap-x-6">
                    {services.map(([url, title, copy]) => (
                      <Link key={url} href={url} onClick={() => setOpen(false)} className="border-t border-line py-4 first:border-t-0">
                        <strong className="block text-sm text-ink">{title}</strong>
                        <span className="mt-1 block text-xs leading-5 text-muted">{copy}</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="bg-ink p-5 text-white">
                  <p className="eyebrow text-soft">HIZLI TEKLİF</p>
                  <h3 className="display mt-3 text-2xl">Aracınızı değerlendirelim.</h3>
                  <p className="mt-3 text-sm leading-6 text-soft">Bilgi ve fotoğrafları gönderin, size dönüş yapalım.</p>
                  <Link href="/#arac-sat" onClick={() => setOpen(false)} className="button-primary mt-5 text-sm">Teklif Al <FaArrowRight /></Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-[1fr_210px] gap-7">
                <div>
                  <p className="eyebrow">HİZMET VERDİĞİMİZ ŞEHİRLER</p>
                  <div className="mt-4 grid grid-cols-3 gap-x-6">
                    {cities.map(([url, city]) => (
                      <Link key={url} href={url} onClick={() => setOpen(false)} className="border-t border-line py-3 text-sm font-semibold text-muted hover:text-ink">{city}</Link>
                    ))}
                  </div>
                </div>
                <div className="border-l border-line pl-6">
                  <p className="eyebrow">TÜRKİYE GENELİ</p>
                  <h3 className="display mt-3 text-2xl">Bulunduğunuz yerdeyiz.</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">Tüm şehirler için araç alım talebi oluşturabilirsiniz.</p>
                  <Link href="/#sehirler" onClick={() => setOpen(false)} className="mt-5 inline-flex items-center gap-2 text-sm font-bold underline decoration-accent decoration-4 underline-offset-4">Şehirleri gör <FaArrowRight /></Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [mobile, setMobile] = useState(false);
  const [section, setSection] = useState<'services' | 'cities' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const close = () => { setMobile(false); setSection(null); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const group = (id: 'services' | 'cities', label: string, href: string, items: string[][]) => (
    <div className="border-b border-line">
      <button
        type="button"
        aria-expanded={section === id}
        onClick={() => setSection(section === id ? null : id)}
        className="flex w-full items-center justify-between py-3 text-left font-semibold"
      >
        {label}
        <FaChevronDown className={`transition ${section === id ? 'rotate-180' : ''}`} />
      </button>
      {section === id && (
        <div className="pb-3 pl-4">
          {items.map(([url, text]) => <Link onClick={close} key={url} href={url} className="block py-2 text-sm text-muted">{text}</Link>)}
          <Link onClick={close} href={href} className="mt-1 block py-2 text-sm font-bold text-ink">Tümünü Gör</Link>
        </div>
      )}
    </div>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/95 backdrop-blur transition-shadow duration-300 ${scrolled ? 'header-scrolled-shadow' : ''}`}>
      <div className={`hidden overflow-hidden border-b border-line bg-surface transition-[max-height] duration-300 lg:block ${scrolled ? 'max-h-0 border-b-0' : 'max-h-9'}`}>
        <div className="site-container flex h-9 items-center justify-end gap-5 text-xs font-semibold">
          <a href={`tel:${siteConfig.phone}`} onClick={trackPhoneClick} className="inline-flex items-center gap-2 text-ink"><FaPhoneAlt />{siteConfig.phoneDisplay}</a>
          <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick} className="inline-flex items-center gap-2 text-ink"><FaWhatsapp />WhatsApp</a>
        </div>
      </div>
      <div className={`site-container flex items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? 'h-16' : 'h-[76px]'}`}>
        <BrandMark />
        <nav aria-label="Ana navigasyon" className="hidden items-center gap-5 xl:flex">
          <Link href="/" className="text-sm font-semibold text-muted hover:text-ink">Ana Sayfa</Link>
          <Mega kind="services" />
          <Mega kind="cities" />
          <Link href="/blog" className="text-sm font-semibold text-muted hover:text-ink">Blog</Link>
          <Link href="/hakkimizda" className="text-sm font-semibold text-muted hover:text-ink">Hakkımızda</Link>
          <Link href="/iletisim" className="text-sm font-semibold text-muted hover:text-ink">İletişim</Link>
        </nav>
        <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick} className="button-whatsapp hidden text-sm xl:inline-flex">
          <FaWhatsapp />Hızlı Teklif Al
        </a>
        <div className="flex items-center gap-2 xl:hidden">
          <a aria-label="Telefon ile ara" href={`tel:${siteConfig.phone}`} onClick={trackPhoneClick} className="grid h-10 w-10 place-items-center rounded-lg border border-line"><FaPhoneAlt /></a>
          <button type="button" aria-label={mobile ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={mobile} onClick={() => setMobile(!mobile)} className="grid h-10 w-10 place-items-center rounded-lg border border-line">
            {mobile ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {mobile && (
        <nav aria-label="Mobil navigasyon" className="border-t border-line bg-bg xl:hidden">
          <div className="site-container py-3">
            <Link onClick={close} href="/" className="block border-b border-line py-3 font-semibold">Ana Sayfa</Link>
            {group('services', 'Hizmetler', '/hizmetler', services)}
            {group('cities', 'Şehirler', '/#sehirler', cities)}
            {[['/blog', 'Blog'], ['/hakkimizda', 'Hakkımızda'], ['/iletisim', 'İletişim']].map(([url, text]) => (
              <Link onClick={close} key={url} href={url} className="block border-b border-line py-3 font-semibold">{text}</Link>
            ))}
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={() => { trackWhatsAppClick(); close(); }} className="button-whatsapp mt-4 w-full">
              <FaWhatsapp />WhatsApp ile Teklif Al
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
