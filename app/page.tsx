import { BasvuruForm } from "./basvuru-form";

const NAV = [
  { href: "#program", label: "Program" },
  { href: "#egitimler", label: "Eğitimler" },
  { href: "#ekip", label: "Ekip" },
  { href: "#iletisim", label: "İletişim" },
];

const FEATURES = [
  {
    title: "Güvenlik Odaklı",
    text: "Her markadan motosiklet kullanan sürücülere açık, güvenlik öncelikli eğitim programı.",
  },
  {
    title: "Roadcraft Metodolojisi",
    text: "İleri sürüş tekniklerinde referans alınan Motorcycle Roadcraft sistemi temelinde eğitim.",
  },
  {
    title: "Pratik Uygulama",
    text: "Teori ve pratiğin bir arada olduğu, gerçek yol koşullarında uygulanan eğitimler.",
  },
  {
    title: "MEB Belgeli Eğitmen",
    text: "Eğitimler, MEB Motosiklet Güvenli ve İleri Sürüş Teknikleri Belgesine sahip eğitmen tarafından verilir.",
  },
];

const MODULES = [
  {
    name: "Teorik Çalışma",
    tagline: "Sürüş Zihinde Başlar",
    text: "Motosiklet Yol Sanatı metodolojisi ile risk yönetimi, yol okuma ve sürüş psikolojisi üzerine temel teorik eğitim.",
    duration: "4 Saat",
    capacity: "Maks. 8 Kişi",
    image: "/modules/teorik-calisma-sinif-egitimi.jpg",
  },
  {
    name: "FullControl",
    tagline: "Hakimiyet Eğitimi",
    text: "Kapalı alanda viraj teknikleri, acil frenleme, manevra becerileri ve düşük hızda denge çalışmaları.",
    duration: "1 Tam Gün",
    capacity: "Maks. 5 Kişi",
    image: "/modules/fullcontrol-kapali-alan-viraj.jpg",
  },
  {
    name: "RoadCraft",
    tagline: "İleri Sürüş Teknikleri Eğitimi",
    text: "Gerçek yolda ileri sürüş eğitimi. Yol okuma, pozisyon ve güvenlik stratejisini sahada uygulama.",
    duration: "1 Tam Gün · ~250 km",
    capacity: "Maks. 6 Kişi",
    image: "/modules/roadcraft-orman-yolu-grup.jpg",
  },
  {
    name: "TrailCraft",
    tagline: "Offroad Hakimiyet Eğitimi",
    text: "Off-road temel teknikleri: zemin geçişleri, denge, yokuş iniş-çıkış ve doğada sürüş hakimiyeti.",
    duration: "1 Tam Gün Off-Road",
    capacity: "Maks. 6 Kişi",
    image: "/modules/trailcraft-offroad-toprak-yol.jpg",
  },
];

const FORMATS = [
  {
    title: "Birebir Özel Ders",
    text: "Tüm eğitimleri eğitmeninizle birebir alabilirsiniz. Katılımcı, kendisine en uygun dersi özel olarak planlar.",
  },
  {
    title: "Grup Dersi",
    text: "Dilerseniz grup derslerine dahil olarak diğer sürücülerle birlikte eğitim alabilirsiniz.",
  },
  {
    title: "Avantajlı Paket",
    text: "Teorik + FullControl + RoadCraft eğitimlerini paket halinde alın, avantajlı koşullardan yararlanın.",
  },
];

const GALLERY = [
  { src: "/gallery/roadcraft-dag-yolu-ikili-viraj.jpg", alt: "RoadCraft eğitiminde dağ yolunda ikili viraj" },
  { src: "/gallery/roadcraft-dag-yolu-konvoy.jpg", alt: "RoadCraft eğitiminde dağ yolunda ProRide konvoyu" },
  { src: "/gallery/roadcraft-keskin-viraj-tek-surucu.jpg", alt: "RoadCraft eğitiminde keskin virajda tek sürücü" },
  { src: "/gallery/roadcraft-gol-kenari-grup.jpg", alt: "RoadCraft eğitiminde göl kenarında grup" },
  { src: "/gallery/roadcraft-orman-yolu-ikili.jpg", alt: "RoadCraft eğitiminde orman yolunda ikili sürüş" },
  { src: "/gallery/roadcraft-cam-ormaninda-viraj.jpg", alt: "RoadCraft eğitiminde çam ormanında viraj" },
  { src: "/gallery/fullcontrol-koni-slalom.jpg", alt: "FullControl eğitiminde koni slalomu" },
  { src: "/gallery/fullcontrol-birebir-egitmen-yonlendirme.jpg", alt: "FullControl birebir eğitimde eğitmen yönlendirmesi" },
  { src: "/gallery/fullcontrol-egitmen-brifingi.jpg", alt: "FullControl eğitimi öncesi eğitmen brifingi" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-ink text-white">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <img src="/logo-dark.jpg" alt="ProRide Program" width={44} height={44} className="h-11 w-11 rounded-lg object-cover" />
            <span className="font-display text-sm font-semibold tracking-widest text-white/80">PRORIDE PROGRAM</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#iletisim"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
          >
            Başvur
          </a>
        </div>
      </header>

      <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24">
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[150px]" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="mb-6 text-xs font-semibold tracking-[0.3em] text-brand">PRORIDE PROGRAM</p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-white md:text-7xl lg:text-8xl">
            Sürmek Yetmez, Hakim Ol!
          </h1>
          <p className="mt-6 text-lg text-white/70 md:text-xl">
            Türkiye&apos;nin en kapsamlı motosiklet güvenli sürüş eğitim programı
          </p>
          <p className="mt-2 text-sm text-white/40">
            Tutku başlar, Bilgi şekillendirir, Profesyonellik özgürleştirir.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#egitimler"
              className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
            >
              Eğitimleri Keşfet
            </a>
            <a
              href="#iletisim"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              Başvur
            </a>
          </div>
        </div>
      </section>

      <section id="program" className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand">Hakkımızda</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
            ProRide Program Nedir?
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-white/70">
            <p>
              ProRide, motosikletli yaşamında kendini geliştirmek isteyen her sürücüye yönelik güvenli ve ileri
              sürüş teknikleri eğitimleri sunan bağımsız bir programdır. Motorcycle Roadcraft metodolojisi
              temelinde, Türkiye&apos;nin tarihi ve coğrafi güzelliklerini keşfederken sürüş becerilerinizi üst
              seviyeye taşıyoruz.
            </p>
            <p className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm text-white/60">
              ProRide bir Motorlu Taşıtlar Sürücü Kursu değildir; ehliyet vermez. Amacımız, mevcut sürücülerin
              güvenli ve ileri sürüş becerilerini geliştirmektir.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="rounded-xl border border-white/5 bg-white/5 p-6 transition-colors hover:bg-white/10">
                <h3 className="font-display text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-white/60">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="egitimler" className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand">Eğitim Programları</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">Eğitimlerimiz</h2>
          <p className="mt-3 text-white/50">2026 eğitim döneminde sunulan programlar</p>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MODULES.map((module) => (
              <article key={module.name} className="overflow-hidden rounded-xl border border-white/5 bg-white/5 transition-colors hover:border-brand/20">
                <img src={module.image} alt={`${module.name} — ${module.tagline}`} width={800} height={500} className="h-52 w-full object-cover" />
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-white">{module.name}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{module.tagline}</p>
                  <p className="mt-3 text-sm text-white/60">{module.text}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/40">
                    <span className="rounded-full border border-white/10 px-3 py-1">{module.duration}</span>
                    <span className="rounded-full border border-white/10 px-3 py-1">{module.capacity}</span>
                    <span className="rounded-full border border-white/10 px-3 py-1">Birebir veya Grup</span>
                  </div>
                  <a href="#iletisim" className="mt-5 inline-block text-sm font-semibold text-brand hover:text-white">
                    Detay &amp; Başvuru
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FORMATS.map((format) => (
              <div key={format.title} className="rounded-xl border border-white/5 bg-white/5 p-6 transition-colors hover:bg-white/10">
                <h3 className="font-display text-lg font-semibold text-white">{format.title}</h3>
                <p className="mt-2 text-sm text-white/60">{format.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-brand/30 bg-gradient-to-br from-brand/20 to-brand/5 p-6">
            <p className="text-sm text-white/80">
              Paket içeriği ve güncel koşullar için doğrudan iletişime geçin.
            </p>
            <a href="#iletisim" className="mt-3 inline-block text-sm font-semibold text-white underline">
              Paket İçin İletişime Geç
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand">Galeri</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">ProRider Anları</h2>
          <p className="mt-3 text-white/50">Yollardan, eğitimlerden ve turlardan gerçek kareler</p>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY.map((image) => (
              <figure key={image.src} className="group relative overflow-hidden rounded-lg">
                <img src={image.src} alt={image.alt} width={600} height={400} className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-56" />
                <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/0" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="ekip" className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand">Eğitmen</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">Kim Eğitecek?</h2>
            <h3 className="mt-8 font-display text-2xl font-bold text-white">Erkan Esin</h3>
            <p className="mt-1 text-sm font-medium text-brand">Program Koordinatörü &amp; Eğitmen</p>
            <p className="mt-1 text-xs text-white/40">Bursa</p>
            <p className="mt-4 text-white/70">
              ProRide Program&apos;ı koordine eden ve eğitimleri bizzat veren Erkan Esin ile güvenli ve ileri sürüş
              tekniklerini birebir veya grup derslerinde öğrenin.
            </p>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/5 p-8">
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand">Lokasyonlar</p>
            <h2 className="font-display text-2xl font-bold text-white md:text-3xl">Neredeyiz?</h2>
            <h3 className="mt-6 font-display text-xl font-semibold text-white">Bursa</h3>
            <p className="mt-2 text-sm text-white/60">Uludağ eteklerinde pratik ve yol eğitimleri.</p>
          </div>
        </div>
      </section>

      <section id="iletisim" className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand">İletişim</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">Başvuru Formu</h2>
          <p className="mt-3 text-white/50">İlgilendiğiniz eğitimi seçip bilgilerinizi bırakın, size ulaşalım.</p>
          <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <BasvuruForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-ink py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <span className="font-display text-lg font-bold text-white">Sürmek Yetmez, Hakim Ol!</span>
            <nav className="flex items-center gap-4 text-xs text-white/50">
              {NAV.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </a>
              ))}
              <a href="/kvkk" className="hover:text-white">
                KVKK
              </a>
            </nav>
          </div>
          <p className="text-center text-xs text-white/40 md:text-right">
            © 2026 ProRide Program — Asistpro Bilişim ve Altyapı Hizmetleri Ltd. Şti. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </main>
  );
}
