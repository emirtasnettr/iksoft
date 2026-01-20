import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni | Point Delivery',
  description:
    'Point Delivery KVKK Aydınlatma Metni. Kişisel verilerinizin işlenmesine ilişkin bilgilendirme.',
};

const COMPANY = {
  name: 'Point Delivery',
  address: 'Kasap Sokak, N:8/10 Kat:2, Esentepe/Şişli, İstanbul',
  email: 'info@pointdelivery.com.tr',
  phone: '0850 259 45 45',
};

export default function KvkkAydinlatmaMetniPage() {
  return (
    <main className="bg-white text-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-sm font-extrabold text-gray-900 hover:underline">
            ← Ana sayfa
          </Link>
          <div className="text-xs font-bold text-gray-500">Güncelleme: {new Date().toLocaleDateString('tr-TR')}</div>
        </div>

        <h1 className="mt-6 text-3xl sm:text-4xl font-black tracking-tight">KVKK Aydınlatma Metni</h1>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, {COMPANY.name} (“Şirket”) tarafından
          kişisel verilerinizin işlenmesine ilişkin bilgilendirme amacıyla hazırlanmıştır.
        </p>

        <section className="mt-10 space-y-3">
          <h2 className="text-lg font-extrabold">1) Veri sorumlusu</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Veri sorumlusu: <strong>{COMPANY.name}</strong>
            <br />
            Adres: {COMPANY.address}
            <br />
            E‑posta: <a className="text-gray-900 font-bold hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <br />
            Telefon: <a className="text-gray-900 font-bold hover:underline" href="tel:08502594545">{COMPANY.phone}</a>
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">2) İşlenen kişisel veriler</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Başvuru ve iletişim süreçleri kapsamında; kimlik (ad‑soyad), iletişim (telefon, e‑posta), lokasyon (il/ilçe),
            başvuruya ilişkin beyanlar (araç türü, şirket durumu, belge durumu vb.) ile süreç kapsamında gerekli olması halinde
            ek bilgi ve belgeler işlenebilir.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">3) Amaçlar</h2>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li>Kurye başvuru talebinin alınması, değerlendirilmesi ve sonuçlandırılması</li>
            <li>Başvuru sahibiyle iletişime geçilmesi ve süreç yönetimi</li>
            <li>Operasyonel planlama ve uygunluk kontrollerinin yapılması</li>
            <li>Hukuki yükümlülüklerin yerine getirilmesi ve uyuşmazlıkların yönetimi</li>
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">4) Hukuki sebepler</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Kişisel verileriniz KVKK’nın 5. maddesinde belirtilen; sözleşmenin kurulması/ifasıyla doğrudan ilgili olması,
            veri sorumlusunun hukuki yükümlülüğünü yerine getirmesi, bir hakkın tesisi/kullanılması/korunması ve meşru menfaat
            hukuki sebeplerine dayanarak işlenebilir. Gerekli hallerde açık rızanız ayrıca alınabilir.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">5) Aktarım</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Verileriniz; hizmetin yürütülmesi kapsamında iş ortakları, tedarikçiler (örn. iletişim/BT hizmetleri) ve yetkili
            kamu kurum ve kuruluşlarıyla, KVKK ve ilgili mevzuata uygun şekilde paylaşılabilir.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">6) Saklama süreleri</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            Kişisel verileriniz, işleme amaçları için gerekli olan süre boyunca ve ilgili mevzuatta öngörülen zamanaşımı/saklama
            süreleri ile sınırlı olarak saklanır; sürenin bitiminde silinir, yok edilir veya anonim hale getirilir.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="text-lg font-extrabold">7) KVKK kapsamındaki haklarınız</h2>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
            <li>İşlenmişse buna ilişkin bilgi talep etme</li>
            <li>İşleme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
            <li>Eksik/yanlış işlenen verilerin düzeltilmesini isteme</li>
            <li>Silme/yok etme/anonimleştirme talep etme</li>
            <li>Aktarıldığı üçüncü kişilere bildirilmesini isteme</li>
            <li>İşlemenin kanuna aykırı olması sebebiyle zararın giderilmesini talep etme</li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mt-2">
            Haklarınıza ilişkin taleplerinizi <a className="text-gray-900 font-bold hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> üzerinden
            iletebilirsiniz.
          </p>
        </section>
      </div>
    </main>
  );
}

