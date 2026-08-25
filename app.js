// Local Business Schema Generator — pure client-side. No API, no network calls.
// © Lucky Digitals — MIT licence.

const BUSINESS_TYPES = [
  "LocalBusiness", "Restaurant", "Store", "Dentist", "Physician", "MedicalClinic",
  "LegalService", "Attorney", "AutoRepair", "AutoDealer", "BeautySalon", "HairSalon",
  "DaySpa", "GymCenter", "PhysicalTherapy", "Pharmacy", "VeterinaryCare", "PetStore",
  "Plumber", "Electrician", "RoofingContractor", "HVACBusiness", "MovingCompany",
  "HomeAndConstructionBusiness", "RealEstateAgent", "InsuranceAgency", "AccountingService",
  "FinancialService", "TravelAgency", "LodgingBusiness", "Hotel", "BedAndBreakfast",
  "CafeOrCoffeeShop", "Bakery", "IceCreamShop", "BarOrPub", "Winery",
  "ChildCare", "Preschool", "School", "TutoringService", "DrivingSchool",
  "PhotographyBusiness", "GraphicDesignService", "WebDesignCompany",
  "MarketingCompany", "AdvertisingAgency",
];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DEFAULT_HOURS = { open: "09:00", close: "20:00", closed: false };
const SUNDAY_HOURS = { open: "", close: "", closed: true };

function el(id) { return document.getElementById(id); }
function val(id) { const e = el(id); return e ? (e.value || "").trim() : ""; }
function cleanUrl(u) {
  u = (u || "").trim();
  if (!u) return "";
  if (!/^https?:\/\//i.test(u)) u = "https://" + u;
  return u;
}
function normPhone(p) {
  p = (p || "").trim();
  return p.replace(/[^\d+]/g, "");
}
function parseSocials(text) {
  return (text || "")
    .split(/\r?\n/)
    .map((l) => cleanUrl(l))
    .filter(Boolean);
}
function parseFloat_(v) { const n = parseFloat((v || "").trim()); return Number.isNaN(n) ? null : n; }
function parseInt_(v) { const n = parseInt((v || "").trim(), 10); return Number.isNaN(n) ? null : n; }

// ── Populate business type dropdown ────────────────────────────────────────
(function initTypes() {
  const sel = el("business_type");
  BUSINESS_TYPES.forEach((t) => {
    const o = document.createElement("option");
    o.value = t; o.textContent = t;
    sel.appendChild(o);
  });
})();

// ── Build the opening hours block ──────────────────────────────────────────
(function initHours() {
  const root = el("hours");
  DAYS.forEach((day) => {
    const defaults = day === "Sunday" ? SUNDAY_HOURS : DEFAULT_HOURS;
    const row = document.createElement("div");
    row.className = "hour-row";
    row.innerHTML = `
      <span class="day">${day}</span>
      <input type="time" data-day="${day}" data-kind="open" value="${defaults.open}" />
      <input type="time" data-day="${day}" data-kind="close" value="${defaults.close}" />
      <label class="closed"><input type="checkbox" data-day="${day}" data-kind="closed" ${defaults.closed ? "checked" : ""}/> Closed</label>
    `;
    root.appendChild(row);
  });

  // When "Closed" is ticked, disable the two time inputs visually
  root.addEventListener("change", (e) => {
    if (e.target.dataset && e.target.dataset.kind === "closed") {
      const day = e.target.dataset.day;
      root.querySelectorAll(`input[data-day="${day}"]`).forEach((inp) => {
        if (inp.type === "time") inp.disabled = e.target.checked;
      });
    }
  });
})();

// ── Collect hours from DOM ─────────────────────────────────────────────────
function collectHours() {
  const specs = [];
  DAYS.forEach((day) => {
    const closed = document.querySelector(`input[data-day="${day}"][data-kind="closed"]`).checked;
    if (closed) return;
    const opens = document.querySelector(`input[data-day="${day}"][data-kind="open"]`).value.trim();
    const closes = document.querySelector(`input[data-day="${day}"][data-kind="close"]`).value.trim();
    if (!opens || !closes) return;
    specs.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    });
  });
  return specs;
}

// ── Main generator ─────────────────────────────────────────────────────────
function generateSchema() {
  const name = val("name");
  if (!name) {
    el("script_out").textContent = "Please enter at least the business name.";
    el("json_out").textContent = "—";
    el("notes_out").textContent = "The business name is required.";
    return;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": val("business_type") || "LocalBusiness",
    name,
  };

  const description = val("description");
  if (description) schema.description = description;

  const url = cleanUrl(val("url"));
  if (url) schema.url = url;

  const phone = normPhone(val("phone"));
  if (phone) schema.telephone = phone;

  const email = val("email");
  if (email) schema.email = email;

  const logo = cleanUrl(val("logo_url"));
  if (logo) schema.logo = logo;

  const image = cleanUrl(val("image_url"));
  if (image) schema.image = image;

  const priceRange = val("price_range");
  if (priceRange) schema.priceRange = priceRange;

  // Address
  const address = { "@type": "PostalAddress" };
  const s = val("street"), c = val("city"), r = val("region"), p = val("postal"), cc = val("country_code");
  if (s) address.streetAddress = s;
  if (c) address.addressLocality = c;
  if (r) address.addressRegion = r;
  if (p) address.postalCode = p;
  if (cc) address.addressCountry = cc.toUpperCase();
  if (s || c || r || p || cc) schema.address = address;

  // Geo
  const lat = parseFloat_(val("lat"));
  const lon = parseFloat_(val("lon"));
  if (lat !== null && lon !== null) {
    schema.geo = { "@type": "GeoCoordinates", latitude: lat, longitude: lon };
  }

  // Hours
  const hours = collectHours();
  if (hours.length) schema.openingHoursSpecification = hours;

  // Socials
  const socials = parseSocials(val("socials"));
  if (socials.length) schema.sameAs = socials;

  // Rating
  const rating = parseFloat_(val("rating"));
  const rc = parseInt_(val("review_count"));
  if (rating !== null && rc && rc > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: rating,
      reviewCount: rc,
      bestRating: 5,
      worstRating: 1,
    };
  }

  const jsonLd = JSON.stringify(schema, null, 2);
  const scriptTag = `<script type="application/ld+json">\n${jsonLd}\n</script>`;

  el("script_out").textContent = scriptTag;
  el("json_out").textContent = jsonLd;
  el("notes_out").textContent = buildNotes(schema);
}

function buildNotes(schema) {
  const notes = [];
  if (!schema.address) notes.push("• Consider adding an address — Google Maps ranking benefits from full NAP.");
  if (!schema.telephone) notes.push("• Add a telephone number for click-to-call in rich results.");
  if (!schema.url) notes.push("• Add your website URL.");
  if (!schema.openingHoursSpecification) notes.push("• Add opening hours so Google can show 'Open now' status.");
  if (!schema.image) notes.push("• An image URL enables logo/photo display in rich results.");
  if (!schema.aggregateRating) notes.push("• Rating + review count trigger star snippets — include only if the data is real and verifiable.");
  if (!schema.sameAs) notes.push("• Add social profile URLs to strengthen entity signals for the Google Knowledge Graph.");
  if (!schema.geo) notes.push("• Coordinates help with proximity ranking.");
  if (notes.length === 0) notes.push("✅ Looks complete — no obvious missing fields.");
  notes.push("");
  notes.push("Paste the <script> tag in the <head> of your homepage or location page.");
  notes.push("Then validate with the Google Rich Results Test:");
  notes.push("https://search.google.com/test/rich-results");
  return notes.join("\n");
}

// ── Copy-to-clipboard ─────────────────────────────────────────────────────
document.addEventListener("click", (e) => {
  if (e.target.classList && e.target.classList.contains("copy")) {
    const targetId = e.target.dataset.target;
    const text = el(targetId).textContent;
    if (!text || text === "—") return;
    navigator.clipboard.writeText(text).then(() => {
      e.target.classList.add("copied");
      const original = e.target.textContent;
      e.target.textContent = "✓ Copied";
      setTimeout(() => {
        e.target.classList.remove("copied");
        e.target.textContent = original;
      }, 1500);
    });
  }
});

// ── Wire buttons ──────────────────────────────────────────────────────────
el("generate").addEventListener("click", generateSchema);
el("reset").addEventListener("click", () => {
  document.querySelectorAll("input, textarea, select").forEach((inp) => {
    if (inp.type === "checkbox") inp.checked = false;
    else if (inp.id !== "business_type") inp.value = "";
  });
  el("business_type").value = "LocalBusiness";
  el("country_code").value = "IN";
  // Re-init hours to defaults
  el("hours").innerHTML = "";
  (function () {
    const root = el("hours");
    DAYS.forEach((day) => {
      const defaults = day === "Sunday" ? SUNDAY_HOURS : DEFAULT_HOURS;
      const row = document.createElement("div");
      row.className = "hour-row";
      row.innerHTML = `
        <span class="day">${day}</span>
        <input type="time" data-day="${day}" data-kind="open" value="${defaults.open}" />
        <input type="time" data-day="${day}" data-kind="close" value="${defaults.close}" />
        <label class="closed"><input type="checkbox" data-day="${day}" data-kind="closed" ${defaults.closed ? "checked" : ""}/> Closed</label>
      `;
      root.appendChild(row);
    });
  })();
  el("script_out").textContent = "Fill the form and click Generate.";
  el("json_out").textContent = "—";
  el("notes_out").textContent = "—";
});
