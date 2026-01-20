import Link from 'next/link';
import Footer from '@/components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header (homepage style) */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group inline-flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-900 text-white shadow-sm">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 18V8.5a2.5 2.5 0 0 1 2.5-2.5H12a5 5 0 0 1 0 10H7Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.5 10.5h2a2.5 2.5 0 0 1 0 5h-2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-tight">
              IKSoft
              <span className="ml-1 text-xs font-medium text-gray-400 group-hover:text-gray-500">Platform</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/features" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Özellikler
            </Link>
            <Link href="/how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Nasıl Çalışır?
            </Link>
            <Link href="/why-joblin" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Neden IKSoft
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-900">
              Hakkımızda
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="/auth/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Giriş Yap
            </Link>
            <Link
              href="/auth/register"
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black"
            >
              Ücretsiz Başla
            </Link>
          </div>

          {/* Mobile menu (no JS) */}
          <details className="relative md:hidden">
            <summary className="list-none rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Menü
            </summary>
            <div className="absolute right-0 mt-2 w-64 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
              <Link href="/features" className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Özellikler
              </Link>
              <Link href="/how-it-works" className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Nasıl Çalışır?
              </Link>
              <Link href="/why-joblin" className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Neden IKSoft
              </Link>
              <Link href="/about" className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-50">
                Hakkımızda
              </Link>
              <div className="my-2 h-px bg-gray-100" />
              <Link href="/auth/login" className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                Giriş Yap
              </Link>
              <Link
                href="/auth/register"
                className="mt-1 block rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black"
              >
                Ücretsiz Başla
              </Link>
            </div>
          </details>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-blue-200/30 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-200/25 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                Kurumsal tanıtım
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                IKSoft hakkında
                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  daha net, daha hızlı süreçler
                </span>
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-gray-600">
                IKSoft; iş ilanı oluşturma, operasyonel onay, aday atama ve takvim takibini tek panelde birleştirir.
                Amaç: süreçleri şeffaf, ölçülebilir ve kolay yönetilebilir hale getirmek.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/auth/register"
                  className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black"
                >
                  Ücretsiz Başla
                </Link>
                <Link
                  href="/#features"
                  className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
                >
                  Özellikleri gör
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section className="bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Ne yapıyoruz?</h2>
              <p className="mt-3 text-lg text-gray-600">
                İlanın açılmasından adayın vardiyasına kadar olan akışı tek yerde topluyoruz.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {[
                {
                  title: 'Tek akış',
                  desc: 'İlan → onay → atama → aday yanıtı → takvim. Kopuk süreç yok.',
                },
                {
                  title: 'Şeffaf maliyet',
                  desc: 'KDV, hizmet bedeli ve toplam maliyet net; sürpriz yok.',
                },
                {
                  title: 'Takvim & görünürlük',
                  desc: 'Saatlik/haftalık plan ile kimin ne zaman çalıştığı netleşir.',
                },
              ].map((x) => (
                <div key={x.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="text-base font-extrabold text-gray-900">{x.title}</div>
                  <div className="mt-2 text-sm leading-relaxed text-gray-600">{x.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission / Vision */}
        <section className="bg-gradient-to-b from-white to-gray-50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="text-sm font-semibold text-blue-700">Misyon</div>
                <div className="mt-2 text-2xl font-extrabold text-gray-900">Süreçleri sadeleştirmek</div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  İşe alım ve operasyon süreçlerini herkes için anlaşılır, izlenebilir ve hızlı hale getirmek.
                </p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="text-sm font-semibold text-indigo-700">Vizyon</div>
                <div className="mt-2 text-2xl font-extrabold text-gray-900">Kurumsal standartta takip</div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Doğru aday–doğru iş eşleşmesini, şeffaf maliyet ve takvim görünürlüğüyle standart hale getirmek.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Değerlerimiz</h2>
              <p className="mt-3 text-lg text-gray-600">Ürünü bu prensiplerle geliştiriyoruz.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'Şeffaflık', desc: 'Maliyet, süre ve durumlar net şekilde görünür.' },
                { title: 'Güven', desc: 'Rol bazlı erişim ve kontrollü süreç adımları.' },
                { title: 'Hız', desc: 'Tek ekranda yönetim: daha az yazışma, daha çok aksiyon.' },
                { title: 'Kullanılabilirlik', desc: 'Sade arayüz, net hiyerarşi, mobil uyumluluk.' },
              ].map((v) => (
                <div key={v.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="text-base font-extrabold text-gray-900">{v.title}</div>
                  <div className="mt-2 text-sm leading-relaxed text-gray-600">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-b from-white to-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm lg:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
                <div>
                  <div className="text-sm font-semibold text-gray-900">Hemen başlayın</div>
                  <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
                    Süreci tek panelde yönetin.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    IKSoft ile ilan açma, maliyet özeti ve takvim takibini birkaç adımda devreye alın.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <Link
                    href="/auth/login"
                    className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
                  >
                    Giriş Yap
                  </Link>
                  <Link
                    href="/auth/register"
                    className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-black"
                  >
                    Ücretsiz Başla
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
