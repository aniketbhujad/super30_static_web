/* ============ DATA ============ */
// TIP: to use real photos, add `photos: ["images/ziro-1.jpg", ...]` to any place (up to 6).
// If a photo is missing or fails to load, a painted illustration is shown instead.
const PLACES = [
  {
    id: "ziro", name: "Ziro Valley", state: "Arunachal Pradesh", region: "Northeast", type: "Culture",
    seasons: ["Summer", "Post-monsoon"], best: "Mar – May, Sep – Oct", days: 4, budget: 2200, hub: "Naharlagun (rail)",
    palette: ["#274c3b", "#f6d58e", "#3f7d5a", "#1d4030"],
    tagline: "Rice-fish paddies, bamboo and the gentle Apatani tribe",
    desc: "A high plateau of emerald paddy fields where the Apatani people practise a UNESCO-listed style of rice-fish farming. Mornings arrive in mist, evenings smell of woodsmoke and nights are alive with music.",
    highlights: ["Walk through Hari and Hong village lanes", "Talley Valley Wildlife Sanctuary pine forest trek", "Meghna Cave and Kile Pakho viewpoint", "Ziro Festival of Music (usually September)"],
    tips: ["Indian travellers need an Inner Line Permit; apply online ahead of time.", "Stay in a local homestay and try bamboo-shoot dishes.", "Carry cash; ATMs are few."],
    gallery: ["Paddy fields at dawn", "Apatani village lane", "Bamboo homestay", "Pine forest trail", "Festival lights", "Market morning"]
  },
  {
    id: "majuli", name: "Majuli", state: "Assam", region: "Northeast", type: "Culture",
    seasons: ["Winter", "Post-monsoon"], best: "Oct – Mar", days: 3, budget: 1800, hub: "Jorhat (rail / air)",
    palette: ["#35507a", "#f9c784", "#5c8f6a", "#2c5a46"],
    tagline: "One of the world's largest river islands, floating in the Brahmaputra",
    desc: "A gentle island of monasteries called satras, mask makers, potters and migratory birds. Reaching it by ferry from Nimati Ghat is half the magic.",
    highlights: ["Visit Vaishnavite satras and morning prayers", "Mask making at Samaguri", "Birdwatching along wetlands", "Raas Leela festival (November)"],
    tips: ["Ferries have fixed timings; check the last return boat.", "Rent a bicycle or scooter to roam the island.", "The island is eroding; travel lightly and support local conservation."],
    gallery: ["Ferry crossing", "Satra prayer hall", "Mask artisan", "Island sunset", "Migratory birds", "Village pottery"]
  },
  {
    id: "chopta", name: "Chopta & Tungnath", state: "Uttarakhand", region: "North", type: "Mountains",
    seasons: ["Summer", "Post-monsoon", "Winter"], best: "Mar – Jun, Sep – Nov", days: 4, budget: 2500, hub: "Rishikesh / Haridwar",
    palette: ["#233a6b", "#ffd3a0", "#5f7aa8", "#2b3f66"],
    tagline: "Mini Switzerland with the world's highest Shiva temple",
    desc: "Rolling alpine meadows, rhododendron forests and a short trek to Tungnath and Chandrashila with Himalayan giants spread across the horizon.",
    highlights: ["Tungnath – Chandrashila summit sunrise", "Deoria Tal reflections of Chaukhamba", "Snow camping in winter", "Rhododendron bloom in spring"],
    tips: ["Start the trek before 6 AM for clear views.", "Carry warm layers even in summer.", "Pack out all your waste; the meadows are fragile."],
    gallery: ["Chandrashila sunrise", "Tungnath temple", "Meadow camp", "Deoria Tal", "Rhododendron forest", "Snow trail"]
  },
  {
    id: "gokarna", name: "Gokarna", state: "Karnataka", region: "South", type: "Beaches",
    seasons: ["Winter", "Post-monsoon"], best: "Oct – Mar", days: 4, budget: 2000, hub: "Gokarna Road / Goa airport",
    palette: ["#0f5c7a", "#ffb877", "#1b8aa6", "#e8c58a"],
    tagline: "A sacred temple town with Goa-quiet beaches",
    desc: "Hop between Kudle, Om, Half Moon and Paradise beaches along cliff-top trails, then watch the evening aarti at the ancient Mahabaleshwar temple.",
    highlights: ["Cliff-side beach trek Kudle to Paradise", "Mahabaleshwar temple evening aarti", "Fresh seafood in beach shacks", "Sunset at Om Beach"],
    tips: ["Wear sturdy sandals for the coastal trek.", "Avoid swimming during rough monsoon seas.", "Book beach huts early in December and January."],
    gallery: ["Om Beach curve", "Cliff trail", "Temple evening", "Fishing boats", "Half Moon sand", "Beach shack dinner"]
  },
  {
    id: "spiti", name: "Kaza & Spiti Valley", state: "Himachal Pradesh", region: "North", type: "Mountains",
    seasons: ["Summer", "Monsoon", "Post-monsoon"], best: "May – Oct", days: 7, budget: 3000, hub: "Shimla / Manali (road)",
    palette: ["#5a3b2e", "#ffcf99", "#b5784f", "#7b4d36"],
    tagline: "A cold desert of monasteries, fossils and endless sky",
    desc: "Raw, high-altitude beauty. Whitewashed monasteries cling to cliffs, villages sit above 4,000 m and the stars at night feel close enough to touch.",
    highlights: ["Key Monastery at sunrise", "Hikkim post office and Langza fossils", "Chandratal lake camping", "Kibber and Komic villages"],
    tips: ["Acclimatise for a day or two; altitude sickness is real.", "Fuel and ATMs are limited; plan ahead.", "Roads can close with snow or landslides; keep buffer days."],
    gallery: ["Key Monastery", "Cold desert road", "Chandratal night", "Spiti river bend", "Prayer flags", "Langza Buddha"]
  },
  {
    id: "mawlynnong", name: "Mawlynnong & Living Root Bridges", state: "Meghalaya", region: "Northeast", type: "Nature",
    seasons: ["Winter", "Post-monsoon", "Summer"], best: "Oct – Apr", days: 3, budget: 2300, hub: "Shillong / Guwahati",
    palette: ["#1e5b4a", "#d8f0b0", "#3a9a6a", "#14392f"],
    tagline: "Waterfalls, bridges woven from living roots and spotless villages",
    desc: "In the Khasi Hills, communities have guided rubber-fig roots into bridges over centuries. Pair a clean-village stroll with the Double Decker Root Bridge and crystal-clear Dawki river.",
    highlights: ["Double Decker Living Root Bridge trek", "Sky view tower in Mawlynnong", "Boating on the Umngot river at Dawki", "Nohkalikai and Seven Sisters falls"],
    tips: ["The root-bridge trek has thousands of steps; wear grip shoes.", "Support village homestays and guides.", "Dawki river is clearest in winter."],
    gallery: ["Root bridge", "Village path", "Dawki boat", "Waterfall mist", "Khasi hut", "Cloud valley"]
  },
  {
    id: "gandikota", name: "Gandikota", state: "Andhra Pradesh", region: "South", type: "Heritage",
    seasons: ["Winter", "Post-monsoon"], best: "Oct – Feb", days: 2, budget: 1500, hub: "Kadapa (about 80 km)",
    palette: ["#8b3a2a", "#ffd9a0", "#d5784a", "#a24a30"],
    tagline: "India's own red-rock canyon over the Pennar river",
    desc: "A sandstone gorge carved by the Pennar, with an old fort, a stepped temple and sunsets that turn the whole canyon molten orange.",
    highlights: ["Sunrise and sunset at the gorge viewpoint", "Madhavaraya temple and Jama Masjid", "Camping near the canyon rim", "Boating on the Pennar"],
    tips: ["Visit in winter; summers are fiercely hot.", "Carry water and sun protection.", "Camp only in marked areas and take your trash back."],
    gallery: ["Canyon at dusk", "Fort walls", "Pennar river bend", "Camp under stars", "Temple steps", "Golden ridge"]
  },
  {
    id: "dholavira", name: "Dholavira", state: "Gujarat", region: "West", type: "Heritage",
    seasons: ["Winter"], best: "Nov – Feb", days: 3, budget: 2000, hub: "Bhuj (4–5 hr drive)",
    palette: ["#7c4e1d", "#ffe0a8", "#caa062", "#a77a3b"],
    tagline: "A 4,500-year-old Harappan city at the edge of the Great Rann",
    desc: "A UNESCO World Heritage site with remarkable ancient water engineering. Beyond the ruins lies the vast white salt desert, shimmering at full moon.",
    highlights: ["Walk the citadel, reservoirs and gateway", "Fossil Park on Khadir island", "White Rann sunset", "Kutchi craft villages"],
    tips: ["Stay in Dholavira's tent village or nearby homestays.", "Carry cash; connectivity can be patchy.", "Border-area permits may apply for the Rann; check locally."],
    gallery: ["Ancient reservoirs", "Citadel stones", "Salt desert", "Khadir island", "Kutchi embroidery", "Desert stars"]
  },
  {
    id: "orchha", name: "Orchha", state: "Madhya Pradesh", region: "Central", type: "Heritage",
    seasons: ["Winter", "Post-monsoon"], best: "Oct – Mar", days: 2, budget: 1700, hub: "Jhansi (about 16 km)",
    palette: ["#6a3b5c", "#ffd0a8", "#c98a6a", "#8a4f4f"],
    tagline: "Riverside palaces and royal cenotaphs frozen in time",
    desc: "A medieval Bundela capital by the Betwa river. Chhatris line the water, Jahangir Mahal glows at sunset and Ram Raja temple is the only place where Ram is worshipped as king.",
    highlights: ["Jahangir Mahal and Raja Mahal", "Sunset at the royal chhatris", "Evening aarti at Ram Raja temple", "Rafting on the Betwa"],
    tips: ["Go early to enjoy the monuments without crowds.", "Try local sweets in the market near the temple.", "Combine with Khajuraho for a heritage trip."],
    gallery: ["Jahangir Mahal", "Chhatris at dusk", "Betwa river", "Temple aarti", "Palace corridors", "Market lanes"]
  },
  {
    id: "tarkarli", name: "Tarkarli & Sindhudurg", state: "Maharashtra", region: "West", type: "Beaches",
    seasons: ["Winter", "Post-monsoon"], best: "Nov – Feb", days: 3, budget: 2200, hub: "Kudal station",
    palette: ["#0a5f7a", "#ffcf9a", "#2aa3a6", "#f0d79a"],
    tagline: "Crystal-clear Konkan waters and a fort in the sea",
    desc: "Clean white sand, calm turquoise water and the sea fort of Sindhudurg. Add snorkelling, dolphin boat rides and a Malvani thali to the mix.",
    highlights: ["Sindhudurg sea fort by boat", "Snorkelling and scuba at Tarkarli", "Dolphin spotting at Devbag Sangam", "Malvani seafood thali"],
    tips: ["Book water sports with licensed operators.", "Weekdays are far quieter than weekends.", "Avoid the monsoon months; water sports are closed."],
    gallery: ["Turquoise bay", "Sindhudurg fort", "Dolphin boat", "Coconut grove", "Snorkel reef", "Sunset sand"]
  },
  {
    id: "dzukou", name: "Dzükou Valley", state: "Nagaland", region: "Northeast", type: "Nature",
    seasons: ["Monsoon", "Winter"], best: "Jun – Sep (flowers)", days: 4, budget: 2400, hub: "Kohima",
    palette: ["#2f6a4f", "#e9f3c4", "#6fae72", "#1f4a3a"],
    tagline: "A rolling valley of wildflowers on the Nagaland border",
    desc: "A trek from Viswema leads to a hidden valley carpeted in flowers, including the rare Dzükou lily. Camp under a sky full of stars.",
    highlights: ["Trek through rhododendron forest", "Dzükou lily bloom in early summer", "Stargazing at the valley camp", "Meet Angami Naga villagers in Viswema"],
    tips: ["Inner Line Permit is needed for Nagaland.", "Weather turns quickly; carry rain gear.", "Never pick the flowers; they take years to recover."],
    gallery: ["Valley carpet", "Forest trail", "Camp at dusk", "Rare lilies", "Mist rolls in", "Village welcome"]
  },
  {
    id: "turtuk", name: "Turtuk", state: "Ladakh", region: "North", type: "Culture",
    seasons: ["Summer", "Monsoon"], best: "May – Sep", days: 3, budget: 2800, hub: "Leh (about 200 km)",
    palette: ["#4a4a6f", "#ffd9ad", "#a9805a", "#6e5645"],
    tagline: "A Balti village of apricots, stone houses and old stories",
    desc: "Reached over Khardung La and through Nubra Valley, Turtuk is a green oasis near the Line of Control with a distinct Balti culture and apricot orchards.",
    highlights: ["Walk the stone-paved village lanes", "Balti Heritage House and museum", "Apricot orchards in summer", "Nubra Valley dunes on the way"],
    tips: ["Permits are required; check the latest rules before you travel.", "Stay overnight at Hunder or Diskit en route to acclimatise.", "Respect the military areas and avoid photographing them."],
    gallery: ["Stone village", "Apricot blossom", "Balti kitchen", "Nubra dunes", "Khardung La pass", "Shyok river"]
  }
];

const TYPES = [
  ["All", "✨"], ["Mountains", "🏔️"], ["Beaches", "🏖️"], ["Heritage", "🏰"], ["Nature", "🌿"], ["Culture", "🎎"]
];
const TIPS = [
  ["Permits & paperwork", "Many border and tribal regions (Arunachal, Nagaland, Ladakh, parts of Sikkim and Mizoram) need an Inner Line Permit or similar. Apply online well before departure and carry printed copies plus ID."],
  ["Pack light, pack smart", "Layers beat bulky jackets. Add a reusable water bottle, power bank, rain jacket, basic first-aid kit and offline maps. A cloth bag helps you say no to plastic."],
  ["Altitude & health", "Above 3,000 m, climb slowly, hydrate and rest on day one. Know the signs of altitude sickness and descend if symptoms worsen. Check vaccinations and carry regular medicines."],
  ["Connectivity & cash", "Network can disappear in remote regions. Download maps and tickets offline and carry cash in small notes; many villages have no ATMs or card machines."],
  ["Stay local, spend local", "Choose homestays, local guides and village eateries. You'll get better stories and your money directly supports the community."],
  ["Travel with respect", "Dress modestly at religious places, ask before photographing people, and learn a few local greetings. Leave every place cleaner than you found it."]
];

/* ============ HELPERS ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
let uid = 0;

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let favs = store.get("hi_favs", []);

/* ============ ILLUSTRATED SCENES (used when no photo is set) ============ */
function scene(p, v = 0) {
  const id = "g" + (uid++);
  const [top, bottom, far, near] = p.palette;
  const sx = 90 + (v * 97) % 420, sy = 95 + (v % 3) * 28;
  const hue = v * 14;
  let body = "";

  const sun = `<circle cx="${sx}" cy="${sy}" r="90" fill="#fff" opacity=".18"/><circle cx="${sx}" cy="${sy}" r="46" fill="#fff6cf" opacity=".95"/>`;
  const trees = (xs, y, c) => xs.map(x => `<polygon points="${x},${y} ${x - 16},${y + 42} ${x + 16},${y + 42}" fill="${c}"/><polygon points="${x},${y + 22} ${x - 20},${y + 66} ${x + 20},${y + 66}" fill="${c}"/>`).join("");

  switch (p.type) {
    case "Mountains":
      body = `<polygon points="0,300 90,190 170,260 260,140 360,270 450,180 600,290 600,400 0,400" fill="${far}"/>
        <polygon points="260,140 238,174 252,168 262,180 276,166 286,174" fill="#fff" opacity=".9"/>
        <polygon points="90,190 74,214 88,208 98,218 108,206" fill="#fff" opacity=".85"/>
        <polygon points="0,350 120,250 230,330 330,230 440,330 540,270 600,320 600,400 0,400" fill="${near}"/>
        ${trees([60, 110, 520, 560], 310, "#0f2a22")}`;
      break;
    case "Beaches":
      body = `<rect y="230" width="600" height="170" fill="${far}"/>
        <g stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round">
          <path d="M20,262 q20,-10 40,0 t40,0 t40,0"/><path d="M300,282 q20,-10 40,0 t40,0 t40,0"/><path d="M150,305 q20,-10 40,0 t40,0 t40,0"/></g>
        <path d="M0,335 Q150,295 300,325 T600,312 L600,400 L0,400Z" fill="${near}"/>
        <path d="M470,335 Q482,265 504,205" stroke="#4a2f1a" stroke-width="9" fill="none" stroke-linecap="round"/>
        <g stroke="#1f6b3a" stroke-width="7" fill="none" stroke-linecap="round">
          <path d="M504,205 q-50,-30 -84,10"/><path d="M504,205 q-20,-52 -70,-48"/><path d="M504,205 q30,-50 82,-30"/><path d="M504,205 q50,-6 70,34"/></g>`;
      break;
    case "Heritage":
      body = `<polygon points="0,320 120,270 260,310 400,260 600,310 600,400 0,400" fill="${far}" opacity=".7"/>
        <path d="M110,340 V235 h34 v-26 l14,-22 l14,22 v26 h46 V255 h66 v-50 l22,-34 l22,34 v50 h66 V245 h46 V340Z" fill="${near}"/>
        <g fill="${top}" opacity=".55"><path d="M236,340 v-34 a16,16 0 0 1 32,0 v34Z"/><path d="M306,340 v-34 a16,16 0 0 1 32,0 v34Z"/>
        <rect x="150" y="270" width="14" height="22" rx="7"/><rect x="400" y="262" width="14" height="22" rx="7"/></g>
        <rect y="338" width="600" height="62" fill="${near}"/><rect y="338" width="600" height="6" fill="#000" opacity=".2"/>`;
      break;
    case "Nature":
      body = `<ellipse cx="150" cy="340" rx="300" ry="120" fill="${far}"/><ellipse cx="470" cy="360" rx="300" ry="130" fill="${near}"/>
        ${trees([70, 125, 200, 330, 395, 470, 540], 250, "#10352a")}
        <path d="M0,385 Q300,340 600,385 V400H0Z" fill="#0a241c" opacity=".55"/>`;
      break;
    default: // Culture
      body = `<polygon points="0,310 110,240 240,300 380,230 500,290 600,250 600,400 0,400" fill="${far}"/>
        <path d="M0,345 Q200,315 330,350 T600,340 V400H0Z" fill="${near}"/>
        <path d="M0,372 Q220,350 400,376 T600,368" stroke="#fff" stroke-width="5" fill="none" opacity=".35"/>
        <g stroke="#3b2414" stroke-width="5"><line x1="400" y1="300" x2="400" y2="345"/><line x1="450" y1="300" x2="450" y2="345"/><line x1="500" y1="300" x2="500" y2="345"/></g>
        <rect x="390" y="262" width="120" height="42" fill="#c8924d"/><polygon points="380,264 450,212 520,264" fill="#7a4a24"/>
        <rect x="438" y="276" width="24" height="28" fill="#3b2414"/>
        <g><circle cx="80" cy="150" r="9" fill="#ffb347"/><circle cx="130" cy="120" r="7" fill="#ff7a59"/><circle cx="190" cy="165" r="8" fill="#ffd166"/></g>
        <path d="M150,378 q40,16 90,0 l-10,14 h-70z" fill="#3b2414"/>`;
  }
  return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name} illustration" style="filter:hue-rotate(${hue}deg) saturate(${1 + (v % 2) * .12})">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <rect width="600" height="400" fill="url(#${id})"/>${sun}${body}</svg>`;
}

function visual(p, i = 0) {
  const src = p.photos && p.photos[i];
  if (src) return `<img src="${src}" alt="${p.name}: ${p.gallery[i] || ""}" loading="lazy" data-id="${p.id}" data-i="${i}" onerror="imgFail(this)">`;
  return scene(p, i);
}
window.imgFail = img => {
  const p = PLACES.find(x => x.id === img.dataset.id);
  img.outerHTML = scene(p, +img.dataset.i);
};

/* ============ RENDER GRID ============ */
const state = { q: "", type: "All", region: "All", season: "All", sort: "default" };
const grid = $("#grid");

function cardHTML(p, i) {
  const on = favs.includes(p.id);
  return `<article class="card" data-id="${p.id}" style="animation-delay:${i * 70}ms" tabindex="0">
    <div class="card-art">${visual(p, 0)}
      <span class="badge">${TYPES.find(t => t[0] === p.type)[1]} ${p.type}</span>
      <button class="heart ${on ? "on" : ""}" data-fav="${p.id}" aria-label="Save ${p.name}">${on ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <span class="loc">📍 ${p.state}</span>
      <h3>${p.name}</h3>
      <p>${p.tagline}</p>
      <div class="meta"><span>🗓 ${p.best}</span><span>⏱ ${p.days} days</span><span>₹${p.budget.toLocaleString("en-IN")}/day</span></div>
    </div></article>`;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = PLACES.filter(p =>
    (state.type === "All" || p.type === state.type) &&
    (state.region === "All" || p.region === state.region) &&
    (state.season === "All" || p.seasons.includes(state.season)) &&
    (!q || [p.name, p.state, p.region, p.type, p.tagline, p.desc].join(" ").toLowerCase().includes(q))
  );
  if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (state.sort === "budget") list.sort((a, b) => a.budget - b.budget);
  if (state.sort === "days") list.sort((a, b) => a.days - b.days);
  return list;
}

function render() {
  const list = filtered();
  grid.innerHTML = list.map(cardHTML).join("");
  $("#empty").hidden = list.length > 0;
  $("#resultCount").textContent = `Showing ${list.length} of ${PLACES.length} hidden places`;
  renderFavs();
}

function renderFavs() {
  const list = PLACES.filter(p => favs.includes(p.id));
  $("#favGrid").innerHTML = list.map(cardHTML).join("");
  $("#favEmpty").hidden = list.length > 0;
  $("#favCount").textContent = favs.length;
}

/* ============ CONTROLS ============ */
function buildControls() {
  $("#typeChips").innerHTML = TYPES.map(([t, e]) => `<button class="chip ${t === "All" ? "active" : ""}" data-type="${t}">${e} ${t}</button>`).join("");
  const regions = ["All", ...new Set(PLACES.map(p => p.region))];
  const seasons = ["All", "Winter", "Summer", "Monsoon", "Post-monsoon"];
  $("#regionSel").innerHTML = regions.map(r => `<option value="${r}">${r === "All" ? "All regions" : r}</option>`).join("");
  $("#seasonSel").innerHTML = seasons.map(s => `<option value="${s}">${s === "All" ? "Any season" : s}</option>`).join("");

  $("#typeChips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$(".chip").forEach(c => c.classList.toggle("active", c === b));
    state.type = b.dataset.type; render();
  });
  $("#search").addEventListener("input", e => { state.q = e.target.value; render(); });
  $("#regionSel").addEventListener("change", e => { state.region = e.target.value; render(); });
  $("#seasonSel").addEventListener("change", e => { state.season = e.target.value; render(); });
  $("#sortSel").addEventListener("change", e => { state.sort = e.target.value; render(); });
  $("#resetBtn").addEventListener("click", () => {
    Object.assign(state, { q: "", type: "All", region: "All", season: "All", sort: "default" });
    $("#search").value = ""; $("#regionSel").value = "All"; $("#seasonSel").value = "All"; $("#sortSel").value = "default";
    $$(".chip").forEach(c => c.classList.toggle("active", c.dataset.type === "All"));
    render();
  });
}

/* ============ FAVORITES ============ */
function toggleFav(id) {
  const had = favs.includes(id);
  favs = had ? favs.filter(f => f !== id) : [...favs, id];
  store.set("hi_favs", favs);
  const p = PLACES.find(x => x.id === id);
  toast(had ? `Removed ${p.name} from your list` : `Saved ${p.name} ♥`);
  render();
  if (current === id) updateModalFav();
}

/* ============ MODAL ============ */
const modal = $("#modal");
let current = null;

function openModal(id) {
  const p = PLACES.find(x => x.id === id); if (!p) return;
  current = id;
  $("#modalArt").innerHTML = visual(p, 0);
  $("#mLoc").textContent = `📍 ${p.state} · ${p.region} India`;
  $("#mName").textContent = p.name;
  $("#mTag").textContent = p.tagline;
  $("#mDesc").textContent = p.desc;
  $("#mFacts").innerHTML = [
    ["Best time", p.best], ["Ideal trip", p.days + " days"],
    ["Budget", "₹" + p.budget.toLocaleString("en-IN") + " / day"], ["Getting there", p.hub]
  ].map(([k, v]) => `<div class="fact"><small>${k}</small><b>${v}</b></div>`).join("");
  $("#mHigh").innerHTML = p.highlights.map(h => `<li>${h}</li>`).join("");
  $("#mTips").innerHTML = p.tips.map(h => `<li>${h}</li>`).join("");
  $("#mGallery").innerHTML = p.gallery.map((c, i) => `<button data-i="${i}" aria-label="Open photo: ${c}">${visual(p, i)}<span>${c}</span></button>`).join("");
  updateModalFav();
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $(".modal-card").scrollTop = 0;
  history.replaceState(null, "", "#" + id);
}
function closeModal() {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; current = null;
  history.replaceState(null, "", location.pathname + location.search);
}
function updateModalFav() {
  $("#mFav").textContent = favs.includes(current) ? "♥ Saved to my list" : "♡ Save to my list";
}

/* ============ LIGHTBOX ============ */
const lb = $("#lightbox"); let lbIndex = 0;
function showLb(i) {
  const p = PLACES.find(x => x.id === current);
  lbIndex = (i + p.gallery.length) % p.gallery.length;
  $("#lbFig").innerHTML = `<div>${visual(p, lbIndex)}</div><figcaption>${p.gallery[lbIndex]} <small style="opacity:.6">· ${lbIndex + 1}/${p.gallery.length}</small></figcaption>`;
}
function openLb(i) { showLb(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); }
function closeLb() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }

/* ============ EVENTS ============ */
document.addEventListener("click", e => {
  const heart = e.target.closest("[data-fav]");
  if (heart) { e.stopPropagation(); toggleFav(heart.dataset.fav); return; }
  const card = e.target.closest(".card");
  if (card) openModal(card.dataset.id);
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.classList?.contains("card")) openModal(e.target.dataset.id);
  if (e.key === "Escape") { lb.classList.contains("open") ? closeLb() : closeModal(); }
  if (lb.classList.contains("open")) {
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
  }
});
$("#closeModal").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
$("#mFav").onclick = () => toggleFav(current);
$("#mGallery").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openLb(+b.dataset.i); });
$("#lbClose").onclick = closeLb;
$("#lbPrev").onclick = () => showLb(lbIndex - 1);
$("#lbNext").onclick = () => showLb(lbIndex + 1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
$("#mShare").onclick = async () => {
  const url = location.origin + location.pathname + "#" + current;
  const p = PLACES.find(x => x.id === current);
  try {
    if (navigator.share) await navigator.share({ title: p.name + " – Hidden India", text: p.tagline, url });
    else { await navigator.clipboard.writeText(url); toast("Link copied to clipboard 🔗"); }
  } catch { toast("Couldn't share this time"); }
};
$("#surpriseBtn").onclick = () => openModal(PLACES[Math.floor(Math.random() * PLACES.length)].id);

/* Nav, theme, menu */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 60);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#burger").onclick = () => $("#navLinks").classList.toggle("open");
$("#navLinks").addEventListener("click", e => { if (e.target.tagName === "A") $("#navLinks").classList.remove("open"); });

function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $("#themeBtn").textContent = t === "dark" ? "☀️" : "🌙";
  store.set("hi_theme", t);
}
setTheme(store.get("hi_theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("#themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

/* Newsletter (demo only; no data is sent anywhere) */
$("#newsForm").addEventListener("submit", e => {
  e.preventDefault(); e.target.hidden = true; $("#thanks").hidden = false;
});

/* Accordion */
$("#accordion").innerHTML = TIPS.map(([q, a]) =>
  `<div class="acc"><button aria-expanded="false">${q}<i>+</i></button><div class="panel"><p>${a}</p></div></div>`).join("");
$("#accordion").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const acc = b.parentElement, panel = $(".panel", acc), open = acc.classList.toggle("open");
  b.setAttribute("aria-expanded", open);
  panel.style.maxHeight = open ? panel.scrollHeight + "px" : 0;
});

/* Toast */
let tt;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200);
}

/* Scroll reveal + counters */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
const observeReveals = () => $$(".reveal:not(.in)").forEach(el => io.observe(el));

function counters() {
  const targets = [PLACES.length, new Set(PLACES.map(p => p.state)).size, PLACES.reduce((n, p) => n + p.gallery.length, 0)];
  $$(".stats b").forEach((el, i) => {
    const end = targets[i], t0 = performance.now(), dur = 1600;
    const tick = now => {
      const k = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  $(".stats div:nth-child(2) span").textContent = "States & UTs";
}

/* ============ INIT ============ */
$("#year").textContent = new Date().getFullYear();
buildControls(); render(); observeReveals(); counters();
if (location.hash) { const id = location.hash.slice(1); if (PLACES.some(p => p.id === id)) openModal(id); }