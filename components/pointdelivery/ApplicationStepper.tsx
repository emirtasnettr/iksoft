'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

type VehicleType = 'Araba' | 'Motosiklet' | 'Yok';
type MotoCc = '50cc' | '100cc Üzeri';
type YesNo = 'Evet' | 'Hayır';

type FormData = {
  fullName: string;
  phone: string;
  email: string;
  tckn: string;
  city: string;
  district: string;
  vehicleType: VehicleType | '';
  motoCc: MotoCc | '';
  hasCompany: YesNo | '';
  hasP1: YesNo | '';
  password: string;
  passwordConfirm: string;
};

type StepKey =
  | 'fullName'
  | 'phone'
  | 'email'
  | 'tckn'
  | 'city'
  | 'district'
  | 'vehicleType'
  | 'motoCc'
  | 'hasCompany'
  | 'hasP1'
  | 'password';

const CITY_PRIORITY = ['İstanbul', 'Ankara', 'İzmir', 'Bolu', 'Bursa'] as const;

const ALL_CITIES: string[] = [
  'İstanbul',
  'Ankara',
  'İzmir',
  'Bolu',
  'Bursa',
  'Adana',
  'Adıyaman',
  'Afyonkarahisar',
  'Ağrı',
  'Amasya',
  'Antalya',
  'Artvin',
  'Aydın',
  'Balıkesir',
  'Bilecik',
  'Bingöl',
  'Bitlis',
  'Çanakkale',
  'Çankırı',
  'Çorum',
  'Denizli',
  'Diyarbakır',
  'Edirne',
  'Elazığ',
  'Erzincan',
  'Erzurum',
  'Eskişehir',
  'Gaziantep',
  'Giresun',
  'Gümüşhane',
  'Hakkâri',
  'Hatay',
  'Isparta',
  'Mersin',
  'Kars',
  'Kastamonu',
  'Kayseri',
  'Kırklareli',
  'Kırşehir',
  'Kocaeli',
  'Konya',
  'Kütahya',
  'Malatya',
  'Manisa',
  'Kahramanmaraş',
  'Mardin',
  'Muğla',
  'Muş',
  'Nevşehir',
  'Niğde',
  'Ordu',
  'Rize',
  'Sakarya',
  'Samsun',
  'Siirt',
  'Sinop',
  'Sivas',
  'Tekirdağ',
  'Tokat',
  'Trabzon',
  'Tunceli',
  'Şanlıurfa',
  'Uşak',
  'Van',
  'Yozgat',
  'Zonguldak',
  'Aksaray',
  'Bayburt',
  'Karaman',
  'Kırıkkale',
  'Batman',
  'Şırnak',
  'Bartın',
  'Ardahan',
  'Iğdır',
  'Yalova',
  'Karabük',
  'Kilis',
  'Osmaniye',
  'Düzce',
];

const DISTRICTS: Record<string, string[]> = {
  İstanbul: [
    'Adalar',
    'Arnavutköy',
    'Ataşehir',
    'Avcılar',
    'Bağcılar',
    'Bahçelievler',
    'Bakırköy',
    'Başakşehir',
    'Bayrampaşa',
    'Beşiktaş',
    'Beykoz',
    'Beylikdüzü',
    'Beyoğlu',
    'Büyükçekmece',
    'Çatalca',
    'Çekmeköy',
    'Esenler',
    'Esenyurt',
    'Eyüpsultan',
    'Fatih',
    'Gaziosmanpaşa',
    'Güngören',
    'Kadıköy',
    'Kağıthane',
    'Kartal',
    'Küçükçekmece',
    'Maltepe',
    'Pendik',
    'Sancaktepe',
    'Sarıyer',
    'Silivri',
    'Sultanbeyli',
    'Sultangazi',
    'Şile',
    'Şişli',
    'Tuzla',
    'Ümraniye',
    'Üsküdar',
    'Zeytinburnu',
  ],
  Ankara: [
    'Akyurt',
    'Altındağ',
    'Ayaş',
    'Bala',
    'Beypazarı',
    'Çamlıdere',
    'Çankaya',
    'Çubuk',
    'Elmadağ',
    'Etimesgut',
    'Evren',
    'Gölbaşı',
    'Güdül',
    'Haymana',
    'Kahramankazan',
    'Kalecik',
    'Keçiören',
    'Kızılcahamam',
    'Mamak',
    'Nallıhan',
    'Polatlı',
    'Pursaklar',
    'Sincan',
    'Şereflikoçhisar',
    'Yenimahalle',
  ],
  İzmir: [
    'Aliağa',
    'Balçova',
    'Bayındır',
    'Bayraklı',
    'Bergama',
    'Beydağ',
    'Bornova',
    'Buca',
    'Çeşme',
    'Çiğli',
    'Dikili',
    'Foça',
    'Gaziemir',
    'Güzelbahçe',
    'Karabağlar',
    'Karaburun',
    'Karşıyaka',
    'Kemalpaşa',
    'Kınık',
    'Kiraz',
    'Konak',
    'Menderes',
    'Menemen',
    'Narlıdere',
    'Ödemiş',
    'Seferihisar',
    'Selçuk',
    'Tire',
    'Torbalı',
    'Urla',
  ],
  Bolu: [
    'Merkez',
    'Dörtdivan',
    'Gerede',
    'Göynük',
    'Kıbrıscık',
    'Mengen',
    'Mudurnu',
    'Seben',
    'Yeniçağa',
  ],
  Bursa: [
    'Büyükorhan',
    'Gemlik',
    'Gürsu',
    'Harmancık',
    'İnegöl',
    'İznik',
    'Karacabey',
    'Keles',
    'Kestel',
    'Mudanya',
    'Mustafakemalpaşa',
    'Nilüfer',
    'Orhaneli',
    'Orhangazi',
    'Osmangazi',
    'Yenişehir',
    'Yıldırım',
  ],
};

function onlyDigits(s: string) {
  return s.replace(/\D/g, '');
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidTckn(t: string) {
  const d = onlyDigits(t);
  return d.length === 11;
}

function CardOption({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`pdCard ${selected ? 'pdCardSelected' : ''}`}
    >
      <span className="pdCardLabel">{label}</span>
    </button>
  );
}

export function ApplicationStepper({
  className,
}: {
  className: string;
}) {
  const router = useRouter();

  const baseSteps = useMemo(
    () =>
      [
        'fullName',
        'phone',
        'email',
        'tckn',
        'city',
        'district',
        'vehicleType',
        'hasCompany',
        'hasP1',
        'password',
      ] as StepKey[],
    []
  );

  const [data, setData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    tckn: '',
    city: CITY_PRIORITY[0],
    district: '',
    vehicleType: '',
    motoCc: '',
    hasCompany: '',
    hasP1: '',
    password: '',
    passwordConfirm: '',
  });

  const [stepIdx, setStepIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const steps: StepKey[] = useMemo(() => {
    const s = [...baseSteps];
    // Insert motoCc right after vehicleType if vehicle is motorcycle
    if (data.vehicleType === 'Motosiklet') {
      const i = s.indexOf('vehicleType');
      if (i >= 0) s.splice(i + 1, 0, 'motoCc');
    }
    return s;
  }, [baseSteps, data.vehicleType]);

  const stepKey = steps[stepIdx];
  const total = steps.length;

  const districtsForCity = DISTRICTS[data.city] || [];
  const useDistrictSelect = districtsForCity.length > 0;

  const canGoNext = (() => {
    switch (stepKey) {
      case 'fullName':
        return data.fullName.trim().length >= 2;
      case 'phone':
        return onlyDigits(data.phone).length >= 10;
      case 'email':
        return isValidEmail(data.email);
      case 'tckn':
        return isValidTckn(data.tckn);
      case 'city':
        return !!data.city;
      case 'district':
        return data.district.trim().length >= 2;
      case 'vehicleType':
        return !!data.vehicleType;
      case 'motoCc':
        return !!data.motoCc;
      case 'hasCompany':
        return !!data.hasCompany;
      case 'hasP1':
        return !!data.hasP1;
      case 'password':
        return data.password.length >= 6 && data.password === data.passwordConfirm;
      default:
        return false;
    }
  })();

  const goNext = async () => {
    if (!canGoNext) return;

    if (stepIdx < total - 1) {
      setStepIdx((v) => Math.min(v + 1, total - 1));
      return;
    }

    // Submit: create auth user + candidate profile via public API, then redirect to login.
    setSubmitError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/public/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: data.fullName,
          phone: data.phone,
          email: data.email,
          tckn: data.tckn,
          city: data.city,
          district: data.district,
          vehicleType: data.vehicleType,
          motoCc: data.motoCc,
          hasCompany: data.hasCompany,
          hasP1: data.hasP1,
          password: data.password,
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(payload?.error || 'Başvuru alınamadı. Lütfen tekrar deneyin.');
        setSubmitting(false);
        return;
      }

      setDone(true);
      window.setTimeout(() => {
        const email = encodeURIComponent(data.email.trim());
        const redirect = encodeURIComponent('/dashboard/candidate');
        router.push(`/auth/login?redirect=${redirect}&email=${email}`);
      }, 900);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Başvuru alınamadı. Lütfen tekrar deneyin.';
      setSubmitError(msg);
      setSubmitting(false);
    }
  };

  const goBack = () => setStepIdx((v) => Math.max(v - 1, 0));

  return (
    <div className={className} aria-label="Adım adım başvuru formu">
      <div className="pdStepHeader">
        <div>
          <div className="pdStepTitle">Başvuru</div>
          <div className="pdStepSub">
            Adım {stepIdx + 1}/{total}
          </div>
        </div>
        <div className="pdProgress" aria-hidden="true">
          <div className="pdProgressBar" style={{ width: `${Math.round(((stepIdx + 1) / total) * 100)}%` }} />
        </div>
      </div>

      {done ? (
        <div className="pdDone" role="status" aria-live="polite">
          <div className="pdDoneTitle">Başvurunuz alınmıştır</div>
          <div className="pdDoneSub">Giriş ekranına yönlendiriliyorsunuz…</div>
          {submitting && <div className="pdSpinner" aria-hidden="true" />}
        </div>
      ) : (
        <div className="pdBody">
          {submitError && (
            <div className="pdError" role="alert">
              {submitError}
            </div>
          )}
          {stepKey === 'fullName' && (
            <div className="pdField">
              <label className="pdLabel" htmlFor="pd-fullName">Ad Soyad</label>
              <input
                id="pd-fullName"
                className="pdInput"
                type="text"
                autoComplete="name"
                value={data.fullName}
                onChange={(e) => setData((d) => ({ ...d, fullName: e.target.value }))}
                placeholder="Ad Soyad"
              />
            </div>
          )}

          {stepKey === 'phone' && (
            <div className="pdField">
              <label className="pdLabel" htmlFor="pd-phone">Telefon Numarası</label>
              <input
                id="pd-phone"
                className="pdInput"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={data.phone}
                onChange={(e) => setData((d) => ({ ...d, phone: e.target.value }))}
                placeholder="05xx xxx xx xx"
              />
            </div>
          )}

          {stepKey === 'email' && (
            <div className="pdField">
              <label className="pdLabel" htmlFor="pd-email">Mail Adresi</label>
              <input
                id="pd-email"
                className="pdInput"
                type="email"
                autoComplete="email"
                value={data.email}
                onChange={(e) => setData((d) => ({ ...d, email: e.target.value }))}
                placeholder="ornek@mail.com"
              />
            </div>
          )}

          {stepKey === 'tckn' && (
            <div className="pdField">
              <label className="pdLabel" htmlFor="pd-tckn">T.C Kimlik No</label>
              <input
                id="pd-tckn"
                className="pdInput"
                type="text"
                inputMode="numeric"
                value={data.tckn}
                onChange={(e) => setData((d) => ({ ...d, tckn: onlyDigits(e.target.value).slice(0, 11) }))}
                placeholder="11 haneli"
              />
              <div className="pdHint">11 haneli olacak şekilde giriniz.</div>
            </div>
          )}

          {stepKey === 'city' && (
            <div className="pdField">
              <label className="pdLabel" htmlFor="pd-city">İl</label>
              <select
                id="pd-city"
                className="pdSelect"
                value={data.city}
                onChange={(e) =>
                  setData((d) => ({
                    ...d,
                    city: e.target.value,
                    district: '',
                  }))
                }
              >
                {ALL_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <div className="pdHint">
                İlk sıralar: {CITY_PRIORITY.join(', ')}.
              </div>
            </div>
          )}

          {stepKey === 'district' && (
            <div className="pdField">
              <label className="pdLabel" htmlFor="pd-district">İlçe</label>
              {useDistrictSelect ? (
                <select
                  id="pd-district"
                  className="pdSelect"
                  value={data.district}
                  onChange={(e) => setData((d) => ({ ...d, district: e.target.value }))}
                >
                  <option value="">Seçiniz</option>
                  {districtsForCity.map((ilce) => (
                    <option key={ilce} value={ilce}>
                      {ilce}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="pd-district"
                  className="pdInput"
                  type="text"
                  value={data.district}
                  onChange={(e) => setData((d) => ({ ...d, district: e.target.value }))}
                  placeholder="İlçe"
                />
              )}
            </div>
          )}

          {stepKey === 'vehicleType' && (
            <div className="pdField">
              <div className="pdLabel">Araç Türünüz</div>
              <div className="pdCardGrid">
                {(['Araba', 'Motosiklet', 'Yok'] as VehicleType[]).map((v) => (
                  <CardOption
                    key={v}
                    label={v}
                    selected={data.vehicleType === v}
                    onClick={() =>
                      setData((d) => ({
                        ...d,
                        vehicleType: v,
                        motoCc: v === 'Motosiklet' ? d.motoCc : '',
                      }))
                    }
                  />
                ))}
              </div>
            </div>
          )}

          {stepKey === 'motoCc' && (
            <div className="pdField">
              <div className="pdLabel">Motosiklet Seçimi</div>
              <div className="pdCardGrid">
                {(['50cc', '100cc Üzeri'] as MotoCc[]).map((v) => (
                  <CardOption
                    key={v}
                    label={v}
                    selected={data.motoCc === v}
                    onClick={() => setData((d) => ({ ...d, motoCc: v }))}
                  />
                ))}
              </div>
            </div>
          )}

          {stepKey === 'hasCompany' && (
            <div className="pdField">
              <div className="pdLabel">Şirket var mı?</div>
              <div className="pdCardGrid">
                {(['Evet', 'Hayır'] as YesNo[]).map((v) => (
                  <CardOption
                    key={v}
                    label={v}
                    selected={data.hasCompany === v}
                    onClick={() => setData((d) => ({ ...d, hasCompany: v }))}
                  />
                ))}
              </div>
            </div>
          )}

          {stepKey === 'hasP1' && (
            <div className="pdField">
              <div className="pdLabel">P1 Belgesi var mı?</div>
              <div className="pdCardGrid">
                {(['Evet', 'Hayır'] as YesNo[]).map((v) => (
                  <CardOption
                    key={v}
                    label={v}
                    selected={data.hasP1 === v}
                    onClick={() => setData((d) => ({ ...d, hasP1: v }))}
                  />
                ))}
              </div>
            </div>
          )}

          {stepKey === 'password' && (
            <div className="pdField">
              <label className="pdLabel" htmlFor="pd-password">Şifre Belirleme</label>
              <input
                id="pd-password"
                className="pdInput"
                type="password"
                autoComplete="new-password"
                value={data.password}
                onChange={(e) => setData((d) => ({ ...d, password: e.target.value }))}
                placeholder="En az 6 karakter"
              />
              <label className="pdLabel" htmlFor="pd-password2" style={{ marginTop: 10 }}>
                Şifre (Tekrar)
              </label>
              <input
                id="pd-password2"
                className="pdInput"
                type="password"
                autoComplete="new-password"
                value={data.passwordConfirm}
                onChange={(e) => setData((d) => ({ ...d, passwordConfirm: e.target.value }))}
                placeholder="Şifreyi tekrar yazın"
              />
              <div className="pdHint">Şifre en az 6 karakter olmalı ve iki alan aynı olmalı.</div>
            </div>
          )}

          <div className="pdActions">
            <button
              type="button"
              className="pdBack"
              onClick={goBack}
              disabled={stepIdx === 0}
              aria-disabled={stepIdx === 0}
            >
              Geri
            </button>
            <button
              type="button"
              className={`pdNext ${!canGoNext ? 'pdNextDisabled' : ''}`}
              onClick={goNext}
              disabled={!canGoNext || submitting}
            >
              {stepIdx === total - 1 ? (submitting ? 'Gönderiliyor…' : 'Tamamla') : 'İlerle'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

