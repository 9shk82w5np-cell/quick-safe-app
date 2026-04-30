import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const PHONE = "+5978430749";
const WHATSAPP = "5978430749";
const SITE_URL = "quicksafe.sr";
const BRANDING_IMAGE = "/images/quick-safe-branding.png";

const initialForm = {
  naam: "",
  telefoon: "",
  locatie: "",
  district: "Paramaribo",
  oppervlakte: "350",
  staat: "normaal",
  dienst: "Perceel onderhoud",
  opmerkingen: "",
};

export function calculatePrice(oppervlakte, staat) {
  const m2 = Number(oppervlakte || 0);
  let base = 1000;
  if (m2 > 500 && m2 <= 800) base = 1400;
  if (m2 > 800 && m2 <= 1200) base = 2000;
  if (m2 > 1200) base = 3000;
  const factors = { licht: 1, normaal: 1.2, zwaar: 1.45, "zeer zwaar": 1.9 };
  return Math.max(1000, Math.round(base * (factors[staat] || 1.2)));
}

export function runPriceTests() {
  const tests = [
    { oppervlakte: 0, staat: "licht", expected: 1000 },
    { oppervlakte: 350, staat: "licht", expected: 1000 },
    { oppervlakte: 350, staat: "normaal", expected: 1200 },
    { oppervlakte: 500, staat: "normaal", expected: 1200 },
    { oppervlakte: 501, staat: "licht", expected: 1400 },
    { oppervlakte: 650, staat: "normaal", expected: 1680 },
    { oppervlakte: 900, staat: "zwaar", expected: 2900 },
    { oppervlakte: 1200, staat: "licht", expected: 2000 },
    { oppervlakte: 1201, staat: "licht", expected: 3000 },
    { oppervlakte: 1300, staat: "zeer zwaar", expected: 5700 },
    { oppervlakte: "abc", staat: "onbekend", expected: 1200 },
  ];
  tests.forEach((test) => {
    const actual = calculatePrice(test.oppervlakte, test.staat);
    console.assert(actual === test.expected, `Prijs test mislukt: verwacht ${test.expected}, kreeg ${actual}`);
  });
  return true;
}
if (typeof window !== "undefined") runPriceTests();

function App() {
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const price = useMemo(() => calculatePrice(form.oppervlakte, form.staat), [form.oppervlakte, form.staat]);
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const handleFiles = (event) => setFiles(Array.from(event.target.files || []).map((file) => file.name));

  const whatsappMessage = [
    "Offerte aanvraag QUICK & SAFE", "",
    `Naam: ${form.naam}`,
    `Telefoon: ${form.telefoon}`,
    `District: ${form.district}`,
    `Locatie/kaart: ${form.locatie}`,
    `Oppervlakte: ${form.oppervlakte} m²`,
    `Staat terrein: ${form.staat}`,
    `Dienst: ${form.dienst}`,
    `Richtprijs: vanaf SRD ${price.toLocaleString("nl-NL")}`,
    `Opmerkingen: ${form.opmerkingen || "Geen"}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#f7f3ed] text-[#20150f]">
      <nav className="sticky top-0 z-40 border-b border-white/20 bg-[#20150f]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3"><LogoMark /><div><p className="text-lg font-black leading-none tracking-wide">QUICK & SAFE</p><p className="text-xs uppercase tracking-[0.22em] text-[#d4af37]">Maintenance</p></div></a>
          <div className="hidden items-center gap-6 text-sm font-semibold md:flex"><a href="#diensten" className="hover:text-[#d4af37]">Diensten</a><a href="#werkwijze" className="hover:text-[#d4af37]">Werkwijze</a><a href="#prijzen" className="hover:text-[#d4af37]">Prijzen</a><a href="#offerte" className="rounded-full bg-[#d4af37] px-5 py-2 text-[#20150f] hover:bg-[#e7c85b]">Offerte</a></div>
        </div>
      </nav>

      <header id="home" className="relative overflow-hidden bg-[#20150f] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(212,175,55,.35),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(20,83,45,.55),transparent_35%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm"><span className="text-[#d4af37]">●</span> Paramaribo & Commewijne</div>
            <div className="mb-6 overflow-hidden rounded-[1.5rem] bg-white p-4 shadow-2xl"><img src={BRANDING_IMAGE} alt="QUICK & SAFE logo, servicebus, prijslijst en perceel onderhoud visuals" className="h-auto w-full rounded-2xl object-cover" /></div>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">Professioneel perceelonderhoud voor een strak en veilig terrein.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200">QUICK & SAFE verzorgt perceelonderhoud, gras maaien, snoeiwerk en complete terrein reset voor percelen vanaf 350 m².</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#offerte" className="rounded-2xl bg-[#d4af37] px-7 py-4 text-center font-black text-[#20150f] shadow-xl transition hover:scale-[1.02]">Vraag offerte aan</a><a href={`tel:${PHONE}`} className="rounded-2xl border border-white/20 bg-white/10 px-7 py-4 text-center font-black text-white transition hover:bg-white/15">Bel direct</a></div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3"><Stat value="350m²+" label="Minimum" /><Stat value="SRD 1.000" label="Vanaf" /><Stat value="QR" label="Scan offerte" /></div>
          </div>
          <div className="flex items-center justify-center"><div className="w-full rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur"><div className="rounded-[1.5rem] bg-[#f7f3ed] p-5 text-[#20150f]"><div className="mb-4 flex items-center justify-between"><div><p className="text-sm font-bold uppercase tracking-[.18em] text-[#14532d]">Mobiele service</p><h2 className="text-2xl font-black">Toyota HiAce Branding</h2></div><LogoMark dark /></div><img src={BRANDING_IMAGE} alt="Toyota HiAce busje met QUICK & SAFE logo" className="h-80 w-full rounded-[1.5rem] object-cover object-top shadow-xl" /><div className="mt-5 grid grid-cols-2 gap-3"><MiniCard title="Scan perceelkaart" text="Scan & stuur uw perceel kaart" /><MiniCard title="Snel bereikbaar" text="WhatsApp + bellen" /></div></div></div></div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-16"><SectionIntro eyebrow="Branding & foto's" title="Professionele uitstraling met logo, busje en werkfoto's" text="Deze visuals worden verwerkt in de website zodat klanten direct vertrouwen krijgen: logo, Toyota HiAce busje, prijzen, werkgebied, materiaal en voor/na resultaten." /><div className="mt-8 overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-4 shadow-2xl"><img src={BRANDING_IMAGE} alt="QUICK & SAFE marketing visual met logo, Toyota HiAce busje, prijslijst, werkfoto's en contactgegevens" className="h-auto w-full rounded-[1.5rem] object-cover" /></div></section>

      <section id="diensten" className="mx-auto max-w-7xl px-5 py-16"><SectionIntro eyebrow="Diensten" title="Alles voor een verzorgd perceel" text="Duidelijke diensten, professioneel uitgevoerd en geschikt voor particuliere en zakelijke terreinen." /><div className="mt-8 grid gap-5 md:grid-cols-3"><ServiceCard icon="🌿" title="Perceel onderhoud" text="Gras maaien, onkruid verwijderen en terrein netjes opleveren." /><ServiceCard icon="🪓" title="Complete perceel reset" text="Voor zwaar begroeide of lang verwaarloosde terreinen." /><ServiceCard icon="🌳" title="Snoeiwerk" text="Snoeien van struiken, kleine bomen en overhangende takken." /><ServiceCard icon="🧹" title="Afvoer groenafval" text="Opruimen en afvoeren van takken, bladeren en groenafval." /><ServiceCard icon="💦" title="Hogedruk reinigen" text="Opritten, terrassen, muren en buitenruimtes reinigen." /><ServiceCard icon="📆" title="Periodiek onderhoud" text="Vaste onderhoudsplanning per maand of per project." /></div></section>

      <section id="werkwijze" className="bg-white py-16"><div className="mx-auto max-w-7xl px-5"><SectionIntro eyebrow="Werkwijze" title="Snel offerteproces met kaart en scan" text="Klanten hoeven niet lang te bellen. Ze sturen direct hun perceelkaart, locatie of foto’s." /><div className="mt-8 grid gap-5 md:grid-cols-4"><StepCard n="1" title="Scan QR" text="Scan de QR-code op flyer, bus of visitekaart." /><StepCard n="2" title="Stuur kaart" text="Upload perceelkaart, foto of Google Maps locatie." /><StepCard n="3" title="Prijsindicatie" text="Het systeem geeft direct een richtprijs vanaf SRD 1.000." /><StepCard n="4" title="Uitvoering" text="Na akkoord plannen wij het onderhoud in." /></div></div></section>

      <section id="prijzen" className="mx-auto max-w-7xl px-5 py-16"><div className="grid gap-8 lg:grid-cols-[.95fr_1.05fr]"><div><SectionIntro eyebrow="Prijzen" title="Transparante startprijzen" text="De definitieve prijs hangt af van de grootte, bereikbaarheid en staat van het terrein." /><div className="mt-6 rounded-[2rem] bg-[#14532d] p-6 text-white shadow-xl"><p className="text-sm uppercase tracking-[.18em] text-[#d4af37]">Starttarief</p><p className="mt-2 text-5xl font-black">Vanaf SRD 1.000</p><p className="mt-2 text-white/80">Voor percelen vanaf 350 m² in Paramaribo & Commewijne.</p></div></div><div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl"><PriceRow label="350 – 500 m²" price="SRD 1.000 – 1.400" /><PriceRow label="500 – 800 m²" price="SRD 1.400 – 2.000" /><PriceRow label="800 – 1.200 m²" price="SRD 2.000 – 3.000" /><PriceRow label="1.200 m² +" price="Op offerte" /><p className="mt-5 rounded-2xl bg-[#f7f3ed] p-4 text-sm text-stone-700">Let op: zwaar vervuilde, moeilijk bereikbare of sterk begroeide terreinen kunnen een meerprijs hebben.</p></div></div></section>

      <section className="bg-[#20150f] py-16 text-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2"><div><p className="text-sm font-black uppercase tracking-[.2em] text-[#d4af37]">Herkenbaar op locatie</p><h2 className="mt-3 text-4xl font-black md:text-5xl">Toyota HiAce met QR-code</h2><ul className="mt-6 space-y-3 font-bold"><li>✓ Logo groot zichtbaar aan de zijkant</li><li>✓ QR-code achter en zijkant</li><li>✓ Tekst: Scan & stuur uw perceel kaart</li><li>✓ Premium kleuren: bruin, groen, goud</li><li>✓ Werknemers herkenbaar door het logo op de truitjes</li></ul></div><div className="rounded-[2rem] bg-white/10 p-5"><img src={BRANDING_IMAGE} alt="Toyota HiAce busje met logo en QR-code voorbeeld" className="h-96 w-full rounded-[1.5rem] object-cover object-top shadow-2xl" /></div></div></section>

      <main id="offerte" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[1.1fr_.9fr]"><section className="rounded-[2rem] border border-stone-200 bg-white p-5 shadow-xl md:p-8">{!submitted ? (<form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="space-y-6"><div><p className="text-sm font-bold uppercase tracking-[.18em] text-[#14532d]">Digitaal dossier</p><h2 className="mt-1 text-4xl font-black">Offerte aanvragen</h2><p className="mt-2 text-stone-600">Vul uw gegevens in en stuur uw perceelkaart, locatie of foto’s mee.</p></div><div className="grid gap-4 md:grid-cols-2"><Field label="Naam" value={form.naam} onChange={(value) => update("naam", value)} required /><Field label="Telefoon / WhatsApp" value={form.telefoon} onChange={(value) => update("telefoon", value)} required /><Select label="Werkgebied" value={form.district} onChange={(value) => update("district", value)} options={["Paramaribo", "Commewijne"]} /><Field label="Perceel grootte (m²)" type="number" min="350" value={form.oppervlakte} onChange={(value) => update("oppervlakte", value)} required /></div><div className="grid gap-4 md:grid-cols-2"><Select label="Staat van terrein" value={form.staat} onChange={(value) => update("staat", value)} options={["licht", "normaal", "zwaar", "zeer zwaar"]} /><Select label="Dienst" value={form.dienst} onChange={(value) => update("dienst", value)} options={["Perceel onderhoud", "Complete perceel reset", "Snoeiwerk", "Afvoer groenafval", "Hogedruk reinigen", "Periodiek onderhoud"]} /></div><Field label="Google Maps link / locatie omschrijving" value={form.locatie} onChange={(value) => update("locatie", value)} required /><div className="grid gap-4 md:grid-cols-2"><UploadBox title="Perceelkaart / foto uploaden" text="Upload kaart, Google Maps screenshot, PDF of foto’s." accept="image/*,.pdf" multiple onChange={handleFiles} /><UploadBox title="Scan met camera" text="Maak direct een foto van perceelkaart of terrein." accept="image/*" capture="environment" onChange={handleFiles} /></div>{files.length > 0 && <p className="rounded-2xl bg-[#f7f3ed] p-4 text-sm font-bold text-[#14532d]">{files.length} bestand(en) geselecteerd: {files.join(", ")}</p>}<label className="block"><span className="mb-2 block font-bold">Heeft u nog opmerkingen of vragen?</span><textarea value={form.opmerkingen} onChange={(event) => update("opmerkingen", event.target.value)} rows={4} className="w-full rounded-2xl border border-stone-200 p-4 outline-none focus:ring-2 focus:ring-[#14532d]" placeholder="Bijvoorbeeld: hoog gras, afval aanwezig, toegangspoort, gewenste datum..." /></label><div className="flex flex-col gap-4 rounded-[2rem] bg-[#14532d] p-6 text-white md:flex-row md:items-center md:justify-between"><div><p className="text-sm uppercase tracking-[.18em] text-[#d4af37]">Indicatie prijs</p><p className="text-4xl font-black">Vanaf SRD {price.toLocaleString("nl-NL")}</p><p className="text-sm text-white/75">Definitieve prijs na controle van kaart/foto’s.</p></div><button type="submit" className="rounded-2xl bg-[#d4af37] px-7 py-4 font-black text-[#20150f] transition hover:scale-[1.02]">Verstuur aanvraag</button></div></form>) : (<div className="py-12 text-center"><div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-[#14532d] text-4xl text-white">✓</div><h2 className="text-4xl font-black">Aanvraag ontvangen</h2><p className="mx-auto mt-3 max-w-xl text-stone-600">Bedankt. Open WhatsApp om uw aanvraag direct door te sturen naar QUICK & SAFE.</p><div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><a className="rounded-2xl bg-[#14532d] px-6 py-3 font-bold text-white" href={whatsappUrl} target="_blank" rel="noreferrer">Open in WhatsApp</a><button onClick={() => setSubmitted(false)} className="rounded-2xl bg-stone-100 px-6 py-3 font-bold">Nieuwe aanvraag</button></div></div>)}</section><aside className="space-y-6"><InfoCard title="Werkgebied"><p className="text-stone-600">Wij werken in:</p><p className="mt-2 text-2xl font-black text-[#14532d]">Paramaribo & Commewijne</p></InfoCard><InfoCard title="Contact"><p className="font-bold">QUICK & SAFE</p><p className="mt-3">📞 {PHONE}</p><p>🌐 {SITE_URL}</p></InfoCard><InfoCard title="QR scan"><div className="grid h-40 place-items-center rounded-2xl border-4 border-[#20150f] bg-white text-6xl">▦</div><p className="mt-3 text-center font-black">SCAN & STUUR UW PERCEEL KAART</p></InfoCard></aside></main>

      <footer className="bg-[#20150f] px-5 py-10 text-white"><div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between"><div className="flex items-center gap-3"><LogoMark /><div><p className="font-black">QUICK & SAFE</p><p className="text-sm text-stone-300">Perceelonderhoud • Paramaribo & Commewijne</p></div></div><a href="#offerte" className="rounded-full bg-[#d4af37] px-6 py-3 text-center font-black text-[#20150f]">Vraag offerte aan</a></div></footer>
    </div>
  );
}

function LogoMark({ dark = false }) { return <div className={`grid h-12 w-12 place-items-center overflow-hidden rounded-2xl ${dark ? "bg-white" : "bg-[#d4af37]"} shadow-lg`}><img src={BRANDING_IMAGE} alt="QUICK & SAFE logo" className="h-full w-full object-cover object-left-top" /></div>; }
function SectionIntro({ eyebrow, title, text }) { return <div className="max-w-3xl"><p className="text-sm font-black uppercase tracking-[.2em] text-[#14532d]">{eyebrow}</p><h2 className="mt-3 text-4xl font-black md:text-5xl">{title}</h2><p className="mt-4 text-lg leading-8 text-stone-600">{text}</p></div>; }
function ServiceCard({ icon, title, text }) { return <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl transition hover:-translate-y-1"><div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#14532d] text-3xl text-white">{icon}</div><h3 className="text-xl font-black">{title}</h3><p className="mt-3 leading-7 text-stone-600">{text}</p></div>; }
function StepCard({ n, title, text }) { return <div className="rounded-[2rem] border border-stone-200 bg-[#f7f3ed] p-6"><div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-[#d4af37] font-black text-[#20150f]">{n}</div><h3 className="text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-stone-600">{text}</p></div>; }
function Stat({ value, label }) { return <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-center"><p className="font-black text-[#d4af37]">{value}</p><p className="text-xs text-stone-300">{label}</p></div>; }
function MiniCard({ title, text }) { return <div className="rounded-2xl bg-white p-4 shadow"><p className="font-black text-[#14532d]">{title}</p><p className="text-sm text-stone-600">{text}</p></div>; }
function Field({ label, value, onChange, type = "text", required = false, min }) { return <label className="block"><span className="mb-2 block font-bold">{label}</span><input required={required} min={min} type={type} value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-2xl border border-stone-200 p-4 outline-none focus:ring-2 focus:ring-[#14532d]" /></label>; }
function Select({ label, value, onChange, options }) { return <label className="block"><span className="mb-2 block font-bold">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-2xl border border-stone-200 bg-white p-4 outline-none focus:ring-2 focus:ring-[#14532d]">{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>; }
function UploadBox({ title, text, accept, multiple = false, capture, onChange }) { return <label className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-[#f7f3ed] p-5 transition hover:bg-stone-100"><input type="file" accept={accept} multiple={multiple} capture={capture} onChange={onChange} className="hidden" /><p className="font-black">{title}</p><p className="mt-2 text-sm text-stone-600">{text}</p></label>; }
function PriceRow({ label, price }) { return <div className="flex items-center justify-between gap-4 border-b border-stone-100 py-4"><span className="font-semibold">{label}</span><b className="text-[#14532d]">{price}</b></div>; }
function InfoCard({ title, children }) { return <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl"><h3 className="mb-4 text-2xl font-black">{title}</h3>{children}</div>; }

createRoot(document.getElementById("root")).render(<App />);
