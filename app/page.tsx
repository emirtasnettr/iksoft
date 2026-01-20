import type { Metadata } from 'next';
import styles from './page.module.css';
import { ApplicationStepper } from '@/components/pointdelivery/ApplicationStepper';

export const metadata: Metadata = {
  title: 'Point Delivery | Kurye Başvuru',
  description:
    'Point Delivery kurye işe alım kampanyası. Yemeksepeti projesinde esnaf veya sigortalı kurye olarak çalışmak için online başvurunu yap.',
};

export default function Home() {
  return (
    <div className={styles.page}>
      {/* =========================================================
        Point Delivery Courier Recruitment Landing Page
        - Semantic HTML5
        - Mobile-first, responsive
        - Black-weighted premium UI
        - Form ready for backend integration
      ========================================================== */}

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.headerInner}>
            <a
              className={styles.brand}
              href="https://pointdelivery.com.tr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Point Delivery web sitesi"
            >
              <img
                className={styles.brandLogo}
                src="https://pointdelivery.com.tr/wp-content/uploads/2024/09/image-9.webp"
                alt="Point Delivery"
                loading="eager"
              />
            </a>

            <nav className={styles.nav} aria-label="Sayfa içi menü">
              <a className={styles.navLink} href="#avantajlar">Avantajlar</a>
              <a className={styles.navLink} href="#nasil-calisir">Nasıl Çalışır?</a>
              <a className={styles.navLink} href="#kurye-tipleri">Kurye Tipleri</a>
              <a className={styles.navLink} href="#basvuru">Başvuru</a>
            </nav>

            <div className={styles.headerCtas}>
              <a className={styles.secondaryButton} href="/auth/login">
                Giriş
              </a>
              <a className={`${styles.primaryButton} ${styles.hideOnMobile}`} href="#basvuru">
                Hemen Başvur
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 1) Hero */}
        <section id="basvuru" className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.kicker}>Yemeksepeti Projesi • Kurye Alımı</p>
                <h1 id="hero-title" className={styles.h1}>
                  Point Delivery ile Kurye Ol, Kazancını Yükselt
                </h1>
                <p className={styles.lead}>
                  Yemeksepeti projesinde Esnaf Kurye veya Sigortalı Kurye olarak çalış, haftalık 30.000 TL’ye varan kazanç fırsatını yakala.
                </p>

                <div className={styles.heroCtas}>
                  <a className={styles.primaryButton} href="#basvuru">
                    Hemen Başvur
                  </a>
                  <a className={styles.secondaryButton} href="/auth/login">
                    Giriş
                  </a>
                </div>

                <ul className={styles.heroBullets} aria-label="Öne çıkanlar">
                  <li className={styles.heroBullet}>
                    <span className={styles.heroBulletIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span className={styles.heroBulletText}>Yemeksepeti projesinde çalışma imkânı</span>
                  </li>
                  <li className={styles.heroBullet}>
                    <span className={styles.heroBulletIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M19 11a4 4 0 0 0 0-8" />
                      </svg>
                    </span>
                    <span className={styles.heroBulletText}>Esnaf / Sigortalı seçenekleri</span>
                  </li>
                  <li className={styles.heroBullet}>
                    <span className={styles.heroBulletIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <path d="M14 2v6h6" />
                        <path d="M9 15l1.5 1.5L15 12" />
                      </svg>
                    </span>
                    <span className={styles.heroBulletText}>P2 belge desteği (P1 yoksa)</span>
                  </li>
                </ul>
              </div>

              {/* Hero right column: Step-by-step application */}
              <div className={styles.heroFormCard} aria-label="Başvuru formu">
                <div className={styles.heroFormHeader}>
                  <h2 className={styles.heroFormTitle}>Başvuru Formu</h2>
                  <p className={styles.heroFormSub}>
                    Bilgilerini paylaş, ekibimiz en kısa sürede dönüş yapsın.
                  </p>
                </div>
                <ApplicationStepper className={styles.stepperWrap} />
              </div>
            </div>
          </div>
        </section>

        {/* 2) Advantages */}
        <section id="avantajlar" className={styles.section} aria-labelledby="adv-title">
          <div className={styles.container}>
            <header className={styles.sectionHeader}>
              <h2 id="adv-title" className={styles.h2}>Avantajlar</h2>
              <p className={styles.sub}>
                Net, sürdürülebilir ve düzenli bir çalışma modeli. Başvuru sonrası süreç ekibimiz tarafından adım adım yönetilir.
              </p>
            </header>

            <div className={styles.cardsGrid} role="list">
              {[
                {
                  title: 'Haftalık 30.000 TL’ye Varan Kazanç',
                  desc: 'Proje koşullarına ve performansa göre kazanç potansiyeli.',
                  icon: (
                    <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7H14.5a3.5 3.5 0 0 1 0 7H7" />
                  ),
                },
                {
                  title: 'Esnaf & Sigortalı Çalışma Seçenekleri',
                  desc: 'Kendi aracınla veya sigortalı çalışma modeliyle.',
                  icon: (
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.87M19 11a4 4 0 0 0 0-8" />
                  ),
                },
                {
                  title: 'P2 Belge Desteği',
                  desc: 'P1 belgesi olmayanlar için P2 belge sürecinde destek.',
                  icon: (
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  ),
                },
                {
                  title: 'Yemeksepeti Güvencesi',
                  desc: 'Güçlü iş ortaklığı ve sürdürülebilir proje yapısı.',
                  icon: (
                    <path d="M12 1 3 5v6c0 5 3 9 9 12 6-3 9-7 9-12V5l-9-4Z" />
                  ),
                },
                {
                  title: 'Düzenli Ödemeler',
                  desc: 'Planlı ödeme akışı ve operasyon disiplini.',
                  icon: (
                    <path d="M3 7h18M6 11h12M6 15h10M6 19h8" />
                  ),
                },
                {
                  title: 'Profesyonel Destek Ekibi',
                  desc: 'Başvuru, evrak ve operasyon sürecinde destek.',
                  icon: (
                    <path d="M18 14a4 4 0 0 1-4 4H8l-4 3V6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4z" />
                  ),
                },
              ].map((c) => (
                <article key={c.title} className={styles.card} role="listitem">
                  <div className={styles.cardIcon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      {c.icon}
                    </svg>
                  </div>
                  <h3 className={styles.h3}>{c.title}</h3>
                  <p className={styles.p}>{c.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3) How it works */}
        <section id="nasil-calisir" className={styles.sectionAlt} aria-labelledby="how-title">
          <div className={styles.container}>
            <header className={styles.sectionHeader}>
              <h2 id="how-title" className={styles.h2}>Nasıl Çalışır?</h2>
              <p className={styles.sub}>Süreç şeffaf ve adım adım ilerler.</p>
            </header>

            <ol className={styles.steps} aria-label="Başvuru süreci">
              {[
                'Online başvurunu yap',
                'Başvurun incelensin',
                'Evrak & belge süreci tamamlansın',
                'Yemeksepeti projesinde çalışmaya başla',
              ].map((t, idx) => (
                <li key={t} className={styles.step}>
                  <div className={styles.stepNum} aria-hidden="true">{idx + 1}</div>
                  <div className={styles.stepText}>{t}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4) Courier Types */}
        <section id="kurye-tipleri" className={styles.section} aria-labelledby="types-title">
          <div className={styles.container}>
            <header className={styles.sectionHeader}>
              <h2 id="types-title" className={styles.h2}>Kurye Tipleri</h2>
              <p className={styles.sub}>Size uygun çalışma modelini seçin.</p>
            </header>

            <div className={styles.twoCols}>
              <article className={styles.typeCard}>
                <div className={styles.typeHead}>
                  <span className={styles.typeIcon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M3 12h18" />
                      <path d="M7 8h10" />
                      <path d="M7 16h10" />
                    </svg>
                  </span>
                  <div>
                    <h3 className={styles.h3}>Esnaf Kurye</h3>
                    <p className={styles.typeSub}>Kendi hesabına, esnek çalışma modeli</p>
                  </div>
                </div>
                <ul className={styles.list}>
                  <li>Kendi motoru/arabası ile çalışma</li>
                  <li>Yüksek kazanç potansiyeli</li>
                </ul>
              </article>

              <article className={styles.typeCard}>
                <div className={styles.typeHead}>
                  <span className={styles.typeIcon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 1 3 5v6c0 5 3 9 9 12 6-3 9-7 9-12V5l-9-4Z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  </span>
                  <div>
                    <h3 className={styles.h3}>Sigortalı Kurye</h3>
                    <p className={styles.typeSub}>Düzenli çalışma ve sigorta avantajı</p>
                  </div>
                </div>
                <ul className={styles.list}>
                  <li>Maaş + ek kazanç</li>
                  <li>Sigortalı ve düzenli çalışma</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 6) Trust */}
        <section className={styles.section} aria-labelledby="trust-title">
          <div className={styles.container}>
            <div className={styles.trustGrid}>
              <div>
                <h2 id="trust-title" className={styles.h2}>Güven & Kurumsal Yapı</h2>
                <p className={styles.p}>
                  Point Delivery, last mile ve first mile teslimat çözümlerinde uzman, kurumsal iş ortaklarıyla çalışan profesyonel bir lojistik firmasıdır.
                </p>
              </div>
              <div className={styles.trustBadges} aria-label="Güven rozetleri">
                {[
                  { t: 'Kurumsal süreç', icon: <path d="M20 6 9 17l-5-5" /> },
                  { t: 'Sürdürülebilir iş modeli', icon: <path d="M12 2a10 10 0 1 0 10 10" /> },
                  { t: 'Operasyon altyapısı', icon: <path d="M4 7h16M7 11h10M7 15h10M10 19h4" /> },
                  { t: 'Düzenli ödeme', icon: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7H14.5a3.5 3.5 0 0 1 0 7H7" /> },
                ].map((b) => (
                  <div key={b.t} className={styles.trustBadge}>
                    <span className={styles.trustIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        {b.icon}
                      </svg>
                    </span>
                    <span>{b.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7) Final CTA */}
        <section className={styles.finalCta} aria-labelledby="final-cta-title">
          <div className={styles.container}>
            <div className={styles.finalInner}>
              <h2 id="final-cta-title" className={styles.h2}>
                Şimdi Başvur, Point Delivery ile Kazanmaya Başla
              </h2>
              <div className={styles.finalButtons}>
                <a className={styles.primaryButton} href="#basvuru">Hemen Başvur</a>
                <a className={styles.secondaryButtonOnDark} href="/auth/login">Giriş</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer} aria-label="Sayfa altı">
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <div className={styles.footerGrid}>
              <div>
                <div className={styles.footerBrand}>Point Delivery</div>
                <div className={styles.footerMeta}>Kurye Başvuru Kampanyası</div>

                <div className={styles.footerContact} aria-label="İletişim bilgileri">
                  <div className={styles.footerContactLine}>
                    <strong>Adres:</strong> Kasap Sokak, N:8/10 Kat:2, Esentepe/Şişli
                  </div>
                  <div className={styles.footerContactLine}>
                    <strong>E‑posta:</strong>{' '}
                    <a className={styles.footerLink} href="mailto:info@pointdelivery.com.tr">
                      info@pointdelivery.com.tr
                    </a>
                  </div>
                  <div className={styles.footerContactLine}>
                    <strong>Telefon:</strong>{' '}
                    <a className={styles.footerLink} href="tel:08502594545">
                      0850 259 45 45
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <div className={styles.footerColTitle}>Yasal</div>
                <nav className={styles.footerLinks} aria-label="Yasal linkler">
                  <a className={styles.footerLink} href="/kvkk-aydinlatma-metni">
                    KVKK Aydınlatma Metni
                  </a>
                  <a className={styles.footerLink} href="/cerez-politikasi">
                    Çerez Politikası
                  </a>
                  <a className={styles.footerLink} href="/gizlilik-sozlesmesi">
                    Gizlilik Sözleşmesi
                  </a>
                </nav>
              </div>
            </div>

            <div className={styles.footerBottom}>
              <div className={styles.footerMeta}>© {new Date().getFullYear()} Point Delivery. Tüm hakları saklıdır.</div>
              <div className={styles.footerBottomLinks}>
                <a className={styles.footerLink} href="/kvkk-aydinlatma-metni">KVKK</a>
                <a className={styles.footerLink} href="/cerez-politikasi">Çerez</a>
                <a className={styles.footerLink} href="/gizlilik-sozlesmesi">Gizlilik</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
