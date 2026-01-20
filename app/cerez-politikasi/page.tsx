import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Çerez Politikası | Point Delivery',
  description: 'Point Delivery Çerez Politikası. Çerez türleri ve tercih yönetimi.',
};

const COMPANY = {
  name: 'Point Delivery',
  address: 'Kasap Sokak, N:8/10 Kat:2, Esentepe/Şişli, İstanbul',
  email: 'info@pointdelivery.com.tr',
  phone: '0850 259 45 45',
};

export default function CerezPolitikasiPage() {
  return (
    <main className="bg-white text-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-sm font-extrabold text-gray-900 hover:underline">
            ← Ana sayfa
          </Link>
          <div className="text-xs font-bold text-gray-500">Güncelleme: {new Date().toLocaleDateString('tr-TR')}</div>
        </div>

        <h1 className="mt-6 text-3xl sm:text-4xl font-black tracking-tight">Çerez Politikası</h1>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          Bu Çerez Politikası, {COMPANY.name} tarafından işletilen web sitesinde kullanılan çerezler ve benzeri teknolojiler
          hakkında bilgilendirme amacıyla hazırlanmıştır.
        </p>

        <section className="mt-10 space-y-3">
          <h2 className="text-lg font-extrabold">1) Çerez nedir?</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Çerezler, bir web sitesini ziyaret ettiğinizde cihazınıza kaydedilen küçük metin dosyalarıdır. Çerezler, sitenin
            çalışması, performansın artırılması ve kullanıcı deneyiminin iyileştirilmesi için kullanılabilir.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">2) Hangi tür çerezleri kullanabiliriz?</h2>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li><strong>Zorunlu çerezler</strong>: Sitenin temel işlevlerini sağlayan çerezler.</li>
            <li><strong>Performans/analitik çerezleri</strong>: Site performansını ve kullanım istatistiklerini ölçmeye yardımcı olur.</li>
            <li><strong>İşlevsellik çerezleri</strong>: Tercihlerinizi (dil, bölge vb.) hatırlamaya yardımcı olur.</li>
            <li><strong>Pazarlama çerezleri</strong>: İlgi alanlarınıza yönelik içerik ve kampanyaların sunulmasına yardımcı olur.</li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed">
            Kullanılan çerez türleri, dönemsel olarak değişebilir. Gerekli hallerde çerez tercihleri için ayrıca onay mekanizması
            devreye alınabilir.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">3) Çerezleri nasıl yönetebilirim?</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Tarayıcı ayarlarınız üzerinden çerezleri silebilir veya engelleyebilirsiniz. Çerezleri engellemeniz, sitenin bazı
            işlevlerinin düzgün çalışmamasına neden olabilir.
          </p>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li>Google Chrome: Ayarlar → Gizlilik ve güvenlik → Çerezler</li>
            <li>Safari: Ayarlar → Gizlilik → Çerezler</li>
            <li>Firefox: Ayarlar → Gizlilik ve Güvenlik → Çerezler</li>
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">4) İletişim</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Çerez politikası hakkında sorularınız için bizimle iletişime geçebilirsiniz:
            <br />
            Adres: {COMPANY.address}
            <br />
            E‑posta: <a className="text-gray-900 font-bold hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <br />
            Telefon: <a className="text-gray-900 font-bold hover:underline" href="tel:08502594545">{COMPANY.phone}</a>
          </p>
        </section>
      </div>
    </main>
  );
}

