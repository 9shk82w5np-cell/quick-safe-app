import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const PHONE = "+5978430749";
const EMAIL = "primed2011@gmail.com";
const SITE_URL = "quicksafe.sr/offerte";

const initialForm = {
  naam: "",
  telefoon: "",
  email: "",
  locatie: "",
  district: "Paramaribo",
  oppervlakte: "350",
  staat: "normaal",
  dienst: "Perceel onderhoud",
  opmerkingen: "",
};

function calculatePrice(oppervlakte, staat) {
  const m2 = Number(oppervlakte || 0);
  let base = 1000;
  if (m2 > 500 && m2 <= 800) base = 1400;
  if (m2 > 800 && m2 <= 1200) base = 2000;
  if (m2 > 1200) base = 3000;
  const factors = { licht: 1, normaal: 1.2, zwaar: 1.45, "zeer zwaar": 1.9 };
  return Math.max(1000, Math.round(base * (factors[staat] || 1.2)));
}

function QuickSafeOfferteApp() {
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const price = useMemo(() => calculatePrice(form.oppervlakte, form.staat), [form.oppervlakte, form.staat]);
  const update = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  const handleFiles = (event) => setFiles(Array.from(event.target.files || []).map((file) => file.name));
  const submit = (event) => { event.preventDefault(); setSubmitted(true); };
  const whatsappMessage = [
    "Offerte aanvraag Quick & Safe Maintenance", "",
    `Naam: ${form.naam}`, `Telefoon: ${form.telefoon}`, `Email: ${form.email || "Niet ingevuld"}`,
    `District: ${form.district}`, `Locatie/kaart: ${form.locatie}`, `Oppervlakte: ${form.oppervlakte} m²`,
    `Staat terrein: ${form.staat}`, `Dienst: ${form.dienst}`,
    `Richtprijs: vanaf SRD ${price.toLocaleString("nl-NL")}`,
    `Opmerkingen: ${form.opmerkingen || "Geen"}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent(whatsappMessage)}`;

  return <div className="page">
    <header className="hero">
      <div className="hero-grid">
        <div>
          <div className="pill">✓ Paramaribo & Commewijne</div>
          <h1>Quick & Safe <span>Maintenance</span></h1>
          <p>Offerte systeem voor professioneel onderhoud van percelen vanaf 350 m². Klanten kunnen locatie, perceelkaart en foto’s direct opsturen.</p>
          <div className="actions"><a href="#offerte" className="btn gold">Vraag offerte aan</a><a href={`tel:${PHONE}`} className="btn ghost">Bel {PHONE}</a></div>
        </div>
        <div className="qr-card"><h2>▦ Scan & Vraag Offerte</h2><p>QR-code op flyer, Toyota HiAce busje of visitekaart opent deze pagina.</p><div className="qr">▦</div><b>{SITE_URL}</b></div>
      </div>
    </header>

    <main id="offerte" className="main-grid">
      <section className="panel">
        {!submitted ? <form onSubmit={submit} className="form">
          <div><small>Digitaal dossier</small><h2>Offerte aanvragen</h2><p>Vul uw gegevens in en stuur uw perceelkaart, locatie of foto’s mee.</p></div>
          <div className="two"><Field label="Naam" value={form.naam} onChange={(v)=>update("naam",v)} required/><Field label="Telefoon / WhatsApp" value={form.telefoon} onChange={(v)=>update("telefoon",v)} required/><Field label="E-mail" value={form.email} onChange={(v)=>update("email",v)}/><Select label="Werkgebied" value={form.district} onChange={(v)=>update("district",v)} options={["Paramaribo","Commewijne"]}/></div>
          <div className="two"><Field label="Perceel grootte (m²)" type="number" min="350" value={form.oppervlakte} onChange={(v)=>update("oppervlakte",v)} required/><Select label="Staat van terrein" value={form.staat} onChange={(v)=>update("staat",v)} options={["licht","normaal","zwaar","zeer zwaar"]}/></div>
          <Select label="Dienst" value={form.dienst} onChange={(v)=>update("dienst",v)} options={["Perceel onderhoud","Complete perceel reset","Snoeiwerk","Hogedruk reinigen","Tuin aanleg / beplanting"]}/>
          <div className="two"><UploadBox title="Perceel kaart / foto uploaden" text="Upload kaart, Google Maps screenshot, PDF of foto’s." files={files} onChange={handleFiles} accept="image/*,.pdf" multiple/><UploadBox title="Scan met camera" text="Open camera en maak direct een foto van perceelkaart of terrein." files={[]} onChange={handleFiles} accept="image/*" capture="environment"/></div>
          <Field label="Google Maps link / locatie omschrijving" value={form.locatie} onChange={(v)=>update("locatie",v)} required/>
          <label><b>Heeft u nog opmerkingen of vragen?</b><textarea value={form.opmerkingen} onChange={(e)=>update("opmerkingen",e.target.value)} rows="4" placeholder="Bijvoorbeeld: hoog gras, afval aanwezig, toegangspoort, gewenste datum..." /></label>
          <div className="price"><div><small>Indicatie prijs</small><h3>Vanaf SRD {price.toLocaleString("nl-NL")}</h3><p>Definitieve prijs na controle van kaart/foto’s.</p></div><button type="submit">Verstuur aanvraag ➜</button></div>
        </form> : <div className="success"><div className="check">✓</div><h2>Uw offerte aanvraag is ontvangen</h2><p>Bedankt. U krijgt een digitaal bewijs van uw aanvraag en wij nemen snel contact op. Stuur eventueel extra foto’s via WhatsApp.</p><a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn green">Open in WhatsApp</a><button onClick={()=>setSubmitted(false)} className="btn light">Nieuwe aanvraag</button></div>}
      </section>
      <aside className="side"><Card title="Hoe werkt het?"><Step n="1" title="Scan QR-code" text="Klant scant flyer, visitekaart of busje."/><Step n="2" title="Perceelkaart opsturen" text="Klant uploadt kaart, locatie of foto’s."/><Step n="3" title="Offerte ontvangen" text="Jullie sturen de definitieve offerte."/></Card><Card title="Prijsbasis"><PriceRow label="350 – 500 m²" price="SRD 1.000 – 1.400"/><PriceRow label="500 – 800 m²" price="SRD 1.400 – 2.000"/><PriceRow label="800 – 1.200 m²" price="SRD 2.000 – 3.000"/><PriceRow label="1.200 m² +" price="Op offerte"/></Card><Card title="Contact"><b>Quick & Safe Maintenance</b><p>Paramaribo & Commewijne</p><p>📞 {PHONE}</p><p>✉️ {EMAIL}</p></Card></aside>
    </main>
  </div>;
}
function Field({label,value,onChange,type="text",required=false,min}){return <label><b>{label}</b><input required={required} min={min} type={type} value={value} onChange={(e)=>onChange(e.target.value)}/></label>}
function Select({label,value,onChange,options}){return <label><b>{label}</b><select value={value} onChange={(e)=>onChange(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></label>}
function UploadBox({title,text,files,onChange,accept,multiple,capture}){return <label className="upload"><b>⬆ {title}</b><input type="file" accept={accept} multiple={multiple} capture={capture} onChange={onChange}/><p>{text}</p>{files.length>0 && <small>{files.length} bestand(en): {files.join(", ")}</small>}</label>}
function Card({title,children}){return <div className="card"><h3>{title}</h3>{children}</div>}
function Step({n,title,text}){return <div className="step"><strong>{n}</strong><div><b>{title}</b><p>{text}</p></div></div>}
function PriceRow({label,price}){return <div className="row"><span>{label}</span><b>{price}</b></div>}

createRoot(document.getElementById("root")).render(<QuickSafeOfferteApp />);
