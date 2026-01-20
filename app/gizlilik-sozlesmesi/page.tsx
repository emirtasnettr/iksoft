import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Gizlilik Sözleşmesi | Point Delivery',
  description: 'Point Delivery Gizlilik Sözleşmesi. Kişisel verilerin korunması ve gizlilik esasları.',
};

const COMPANY = {
  name: 'Point Delivery',
  address: 'Kasap Sokak, N:8/10 Kat:2, Esentepe/Şişli, İstanbul',
  email: 'info@pointdelivery.com.tr',
  phone: '0850 259 45 45',
};

export default function GizlilikSozlesmesiPage() {
  return (
    <main className="bg-white text-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-sm font-extrabold text-gray-900 hover:underline">
            ← Ana sayfa
          </Link>
          <div className="text-xs font-bold text-gray-500">Güncelleme: {new Date().toLocaleDateString('tr-TR')}</div>
        </div>

        <h1 className="mt-6 text-3xl sm:text-4xl font-black tracking-tight">Gizlilik Sözleşmesi</h1>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          Bu Gizlilik Sözleşmesi, {COMPANY.name} web sitesini kullanan ziyaretçiler ve başvuru sahipleri için gizlilik
          ilkelerini açıklar.
        </p>

        <section className="mt-10 space-y-3">
          <h2 className="text-lg font-extrabold">1) Kapsam</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Bu metin; web sitesi üzerinden iletilen başvurular, iletişim talepleri ve site kullanımına ilişkin olarak elde
            edilebilen bilgiler için geçerlidir.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">2) Topladığımız bilgiler</h2>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li>İletişim ve kimlik bilgileri (ad‑soyad, telefon, e‑posta)</li>
            <li>Başvuru bilgileri (il/ilçe, araç türü, belge/şirket durumu vb.)</li>
            <li>Teknik bilgiler (IP adresi, tarayıcı bilgisi, cihaz verileri — gerektiği ölçüde)</li>
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">3) Kullanım amaçları</h2>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li>Başvuruların değerlendirilmesi ve süreç yönetimi</li>
            <li>İletişim kurulması ve destek sağlanması</li>
            <li>Güvenlik ve suistimal önleme</li>
            <li>Hukuki yükümlülüklerin yerine getirilmesi</li>
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">4) Güvenlik</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Kişisel verilerin güvenliğini sağlamak için uygun teknik ve idari tedbirleri uygulamayı hedefleriz. Bununla birlikte,
            internet üzerinden yapılan veri iletiminin %100 güvenli olduğu garanti edilemez.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">5) Saklama</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Veriler, işleme amaçları için gerekli süre boyunca ve ilgili mevzuatın öngördüğü sürelerle sınırlı olarak saklanır.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">6) İletişim</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Gizlilikle ilgili talepleriniz için:
            <br />
            <strong>{COMPANY.name}</strong>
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

