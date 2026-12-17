/* ==========================================================================
   ATP Fast Garage – İnteraktif Uygulama Mantığı
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ATP_DATA;
  if (!DATA) return;

  // Uygulama Durumu
  let activeEngineFilter = "Tümü";
  let activeM57Variant = "306D1";
  let activeEtkGroup = "block";
  let activeEtkPos = "01";
  let etkSearchQuery = "";

  // DOM Elemanları
  const engineGrid = document.getElementById("engineGrid");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const m57Dashboard = document.getElementById("m57Dashboard");
  const m57VariantTabs = document.querySelectorAll(".variant-tab");
  const etkGroupTabs = document.querySelectorAll(".etk-tab");
  const etkTableBody = document.getElementById("etkTableBody");
  const etkSvgStage = document.getElementById("etkSvgStage");
  const etkGroupCode = document.getElementById("etkGroupCode");
  const etkDiagramSubtitle = document.getElementById("etkDiagramSubtitle");
  const etkTableSearch = document.getElementById("etkTableSearch");
  const fluidsGrid = document.getElementById("fluidsGrid");

  const globalSearchInput = document.getElementById("globalSearchInput");
  const globalSearchDropdown = document.getElementById("globalSearchDropdown");
  const globalSearchWrap = document.getElementById("globalSearchWrap");

  const engineModalBackdrop = document.getElementById("engineModalBackdrop");
  const engineModalBody = document.getElementById("engineModalBody");
  const engineModalClose = document.getElementById("engineModalClose");
  const toastEl = document.getElementById("toastNotification");

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const serviceRequestForm = document.getElementById("serviceRequestForm");
  const formFeedback = document.getElementById("formFeedback");

  let toastTimer = null;

  /* --------------------------------------------------------------------------
     Yardımcı Fonksiyonlar
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`OEM Parça Kodu kopyalandı: ${text}`),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(`OEM Parça Kodu kopyalandı: ${text}`);
    } catch (e) {
      showToast(`Parça kodu: ${text}`);
    }
    document.body.removeChild(temp);
  }

  function matchesEngineFilter(engine, filter) {
    if (filter === "Tümü") return true;
    if (filter === "Dizel") return engine.category === "Dizel";
    if (filter === "Benzinli") return engine.category === "Benzinli" || engine.isMSeries;
    if (filter === "M Serisi") return engine.isMSeries;
    return true;
  }

  /* --------------------------------------------------------------------------
     1. BMW Motor Kataloğu
     -------------------------------------------------------------------------- */
  function updateFilterCounts() {
    const countAll = document.getElementById("countAll");
    const countDiesel = document.getElementById("countDiesel");
    const countPetrol = document.getElementById("countPetrol");
    const countM = document.getElementById("countM");

    if (countAll) countAll.textContent = DATA.engines.length;
    if (countDiesel) countDiesel.textContent = DATA.engines.filter((e) => matchesEngineFilter(e, "Dizel")).length;
    if (countPetrol) countPetrol.textContent = DATA.engines.filter((e) => matchesEngineFilter(e, "Benzinli")).length;
    if (countM) countM.textContent = DATA.engines.filter((e) => matchesEngineFilter(e, "M Serisi")).length;
  }

  function renderEngineCatalog() {
    if (!engineGrid) return;
    const list = DATA.engines.filter((engine) => matchesEngineFilter(engine, activeEngineFilter));

    engineGrid.innerHTML = list
      .map((engine) => {
        const badgeClass = engine.isMSeries
          ? "badge-m"
          : engine.category === "Dizel"
          ? "badge-diesel"
          : "badge-petrol";
        const cardExtra = engine.featured ? "featured-card" : engine.isMSeries ? "m-card" : "";
        const chassisHtml = engine.chassis
          .slice(0, 5)
          .map((ch) => `<span class="chassis-chip">${escapeHtml(ch)}</span>`)
          .join("");
        const moreChassis =
          engine.chassis.length > 5
            ? `<span class="chassis-chip">+${engine.chassis.length - 5}</span>`
            : "";

        return `
          <article class="engine-card ${cardExtra}" data-engine-id="${escapeHtml(engine.id)}">
            <div class="engine-card-top">
              <div>
                <div class="engine-code-pill">${escapeHtml(engine.code)}</div>
                <div class="engine-config">${escapeHtml(engine.config)}</div>
              </div>
              <span class="engine-cat-badge ${badgeClass}">${escapeHtml(engine.category)}</span>
            </div>

            <h3 class="engine-name">${escapeHtml(engine.name)}</h3>

            <div class="engine-specs-mini">
              <div>
                <span class="mini-spec-label">Güç Aralığı</span>
                <span class="mini-spec-val">${escapeHtml(engine.powerRange)}</span>
              </div>
              <div>
                <span class="mini-spec-label">Tork Aralığı</span>
                <span class="mini-spec-val">${escapeHtml(engine.torqueRange)}</span>
              </div>
              <div>
                <span class="mini-spec-label">Hacim</span>
                <span class="mini-spec-val">${escapeHtml(engine.displacement)}</span>
              </div>
              <div>
                <span class="mini-spec-label">Üretim Yılları</span>
                <span class="mini-spec-val">${escapeHtml(engine.years)}</span>
              </div>
            </div>

            <p class="engine-summary">${escapeHtml(engine.summary)}</p>

            <div class="engine-chassis-list" aria-label="Uyumlu Kasa Kodları">
              ${chassisHtml}${moreChassis}
            </div>

            <div class="engine-card-actions">
              <button type="button" class="btn btn-secondary btn-card js-open-engine" data-engine-id="${escapeHtml(engine.id)}">
                Teknik Dosyayı Aç
              </button>
              ${
                engine.id === "M57"
                  ? `<a href="#m57-ozel" class="btn btn-primary btn-card">M57D30 Merkezi</a>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openEngineModal(engineId) {
    const engine = DATA.engines.find((e) => e.id === engineId);
    if (!engine || !engineModalBackdrop || !engineModalBody) return;

    const highlightsHtml = engine.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    engineModalBody.innerHTML = `
      <span class="section-eyebrow">${escapeHtml(engine.category.toUpperCase())} // TEKNİK MÜHENDİSLİK DOSYASI</span>
      <h2 id="modalEngineTitle" style="margin:0 0 6px;font-size:26px;">${escapeHtml(engine.code)} – ${escapeHtml(engine.name)}</h2>
      <p style="margin:0 0 18px;color:var(--text-secondary);">${escapeHtml(engine.config)} (${escapeHtml(engine.years)})</p>

      <div class="specs-kv-grid" style="margin-bottom:18px;">
        <div class="kv-item">
          <span class="kv-label">Motor Hacmi</span>
          <span class="kv-value mono">${escapeHtml(engine.displacement)}</span>
        </div>
        <div class="kv-item">
          <span class="kv-label">Güç / Tork Aralığı</span>
          <span class="kv-value mono">${escapeHtml(engine.powerRange)} / ${escapeHtml(engine.torqueRange)}</span>
        </div>
        <div class="kv-item">
          <span class="kv-label">Blok Malzemesi</span>
          <span class="kv-value">${escapeHtml(engine.block)}</span>
        </div>
        <div class="kv-item">
          <span class="kv-label">Yakıt &amp; Enjeksiyon Sistemi</span>
          <span class="kv-value">${escapeHtml(engine.fuelSystem)}</span>
        </div>
        <div class="kv-item" style="grid-column: 1 / -1;">
          <span class="kv-label">Önerilen Motor Yağı &amp; Kapasite</span>
          <span class="kv-value mono">${escapeHtml(engine.oilSpec)}</span>
        </div>
      </div>

      <div class="kv-item" style="margin-bottom:14px;">
        <span class="kv-label">Öne Çıkan Mühendislik Detayları</span>
        <ul style="margin:8px 0 0;padding-left:18px;color:var(--text-secondary);font-size:13.5px;">
          ${highlightsHtml}
        </ul>
      </div>

      <div class="kv-item" style="margin-bottom:18px;border-left:3px solid var(--m-red);">
        <span class="kv-label">ATP Garaj Kronik Bakım Tavsiyesi</span>
        <p style="margin:6px 0 0;font-size:13.5px;color:var(--text-secondary);">${escapeHtml(engine.chronicNotes)}</p>
      </div>

      <div class="kv-item" style="margin-bottom:18px;">
        <span class="kv-label">Uyumlu BMW Kasa Kodları</span>
        <div class="engine-chassis-list" style="margin-top:8px;">
          ${engine.chassis.map((c) => `<span class="chassis-chip">${escapeHtml(c)}</span>`).join("")}
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <a href="#iletisim" class="btn btn-primary js-modal-contact" data-engine="${escapeHtml(engine.code)}">
          ${escapeHtml(engine.code)} İçin Randevu / Yazılım Talebi
        </a>
        ${
          engine.id === "M57"
            ? `<a href="#m57-ozel" class="btn btn-secondary js-modal-close-jump">M57D30 Özel Merkezine Git</a>`
            : ""
        }
      </div>
    `;

    engineModalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeEngineModal() {
    if (!engineModalBackdrop) return;
    engineModalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
     2. M57D30 Özel Merkezi
     -------------------------------------------------------------------------- */
  function renderM57Variant(variantKey) {
    const v = DATA.m57Variants[variantKey];
    if (!v || !m57Dashboard) return;

    const isBiTurbo = variantKey === "306D4" || variantKey === "306D5";

    const chronicHtml = v.chronicIssues
      .map((issue) => {
        const riskClass =
          issue.severity === "Kritik Risk"
            ? "risk-critical"
            : issue.severity === "Yüksek Risk"
            ? "risk-high"
            : "risk-medium";
        return `
          <div class="chronic-card">
            <div class="chronic-top">
              <h4 class="chronic-title">${escapeHtml(issue.title)}</h4>
              <span class="risk-badge ${riskClass}">${escapeHtml(issue.severity)}</span>
            </div>
            <p class="chronic-line"><strong>Belirti:</strong> ${escapeHtml(issue.symptom)}</p>
            <p class="chronic-line"><strong>ATP Çözüm Reçetesi:</strong> ${escapeHtml(issue.solution)}</p>
          </div>
        `;
      })
      .join("");

    const stagesHtml = v.stages
      .map((st, idx) => {
        const stageClass =
          idx === 1 || idx === 2 ? "stage-highlight" : idx === 3 ? "stage-extreme" : "";
        return `
          <div class="stage-card ${stageClass}">
            <span class="stage-name">${escapeHtml(st.stage)}</span>
            <div class="stage-numbers">
              <span class="stage-hp">${escapeHtml(st.power)}</span>
              <span class="stage-nm">${escapeHtml(st.torque)}</span>
              <span class="stage-boost">Turbo Basıncı: ${escapeHtml(st.boost)}</span>
            </div>
            <ul class="stage-hw-list">
              ${st.hardware.map((hw) => `<li>${escapeHtml(hw)}</li>`).join("")}
            </ul>
          </div>
        `;
      })
      .join("");

    m57Dashboard.innerHTML = `
      <!-- Üst Özet Şeridi -->
      <div class="m57-banner">
        <div>
          <span class="mono" style="font-size:12px;color:var(--m-sky);font-weight:700;">VARYANT KODU: ${escapeHtml(v.code)} // ${escapeHtml(v.years)}</span>
          <h3 class="m57-banner-title">${escapeHtml(v.engineName)}</h3>
          <div class="m57-banner-meta"><strong>Kullanıldığı Modeller:</strong> ${escapeHtml(v.chassis)}</div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <span class="tech-badge mono-badge">${escapeHtml(v.specs.ecu)}</span>
          <span class="tech-badge" style="border-color:var(--m-red);color:#ff897e;">${escapeHtml(v.turbo.comparisonBadge)}</span>
        </div>
      </div>

      <!-- Teknik Özellikler + Turbo Yapısı -->
      <div class="m57-grid-2">
        <div class="m57-panel">
          <h4 class="panel-heading">
            <span>Teknik Özellikler &amp; Güç Değerleri</span>
            <span class="panel-tag">${escapeHtml(v.code)}</span>
          </h4>
          <div class="specs-kv-grid">
            <div class="kv-item">
              <span class="kv-label">Beygir Gücü (Fabrika)</span>
              <span class="kv-value mono">${escapeHtml(v.specs.hp)}</span>
            </div>
            <div class="kv-item">
              <span class="kv-label">Maksimum Tork</span>
              <span class="kv-value mono">${escapeHtml(v.specs.torque)}</span>
            </div>
            <div class="kv-item">
              <span class="kv-label">Sıkıştırma Oranı</span>
              <span class="kv-value mono">${escapeHtml(v.specs.compression)}</span>
            </div>
            <div class="kv-item">
              <span class="kv-label">Blok Malzemesi</span>
              <span class="kv-value">${escapeHtml(v.specs.blockMaterial)}</span>
            </div>
            <div class="kv-item">
              <span class="kv-label">Silindir Hacmi &amp; Ölçü</span>
              <span class="kv-value mono">${escapeHtml(v.specs.displacement)}</span>
            </div>
            <div class="kv-item">
              <span class="kv-label">Şanzıman Uyumu</span>
              <span class="kv-value">${escapeHtml(v.specs.transmission)}</span>
            </div>
            <div class="kv-item" style="grid-column: 1 / -1;">
              <span class="kv-label">Enjeksiyon &amp; Yakıt Sistemi</span>
              <span class="kv-value">${escapeHtml(v.specs.fuelSystem)}</span>
            </div>
          </div>
        </div>

        <div class="m57-panel turbo-arch-card">
          <h4 class="panel-heading">
            <span>Turbo Yapısı (Tek Turbo vs. Çift Turbo / Bi-Turbo)</span>
            <span class="panel-tag">${isBiTurbo ? "Bİ-TURBO" : "TEK VNT"}</span>
          </h4>

          <div class="turbo-compare-pills">
            <div class="turbo-pill ${!isBiTurbo ? "active-arch" : ""}">
              <strong>Tek Turbo (VNT)</strong>
              <span>306D1 / 306D2 / 306D3 — Değişken kanatçıklı tek salyangoz mimarisi</span>
            </div>
            <div class="turbo-pill ${isBiTurbo ? "active-arch" : ""}">
              <strong>Çift Turbo (Sıralı Bi-Turbo)</strong>
              <span>306D4 / 306D5 — KP39 + K26 iki kademeli basınç yönetimi</span>
            </div>
          </div>

          <div class="turbo-details-box">
            <div class="specs-kv-grid">
              <div>
                <span class="kv-label">Turbo Konfigürasyonu</span>
                <span class="kv-value">${escapeHtml(v.turbo.type)}</span>
              </div>
              <div>
                <span class="kv-label">Stok Boost Basıncı</span>
                <span class="kv-value mono">${escapeHtml(v.turbo.boostStock)}</span>
              </div>
              <div style="grid-column: 1 / -1;">
                <span class="kv-label">Üretici &amp; Ünite Kodu</span>
                <span class="kv-value mono">${escapeHtml(v.turbo.model)}</span>
              </div>
            </div>
            <p>${escapeHtml(v.turbo.architectureDesc)}</p>
          </div>
        </div>
      </div>

      <!-- Kronik Sorunlar ve Çözümleri -->
      <div class="m57-panel">
        <h4 class="panel-heading">
          <span>Kronik Sorunlar ve Çözümleri (${escapeHtml(v.code)})</span>
          <span class="panel-tag">SWIRL FLAPS • EGR • KRANK KASNAĞI • ENJEKTÖR</span>
        </h4>
        <div class="chronic-grid">
          ${chronicHtml}
        </div>
      </div>

      <!-- Modifiye ve Yazılım Potansiyeli -->
      <div class="m57-panel">
        <h4 class="panel-heading">
          <span>Modifiye ve Yazılım Potansiyeli (Stage 1 / Stage 2 / Stage 3 Donanım Listesi)</span>
          <span class="panel-tag">ATP KALİBRASYON</span>
        </h4>
        <div class="stages-grid">
          ${stagesHtml}
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     3. İnteraktif ETK Teknik Çizimler ve OEM Parça Kodları
     -------------------------------------------------------------------------- */
  function getEtkBlueprintSvg(groupId) {
    if (groupId === "block") {
      return `
        <svg viewBox="0 0 540 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Motor Bloğu ve Krank Grubu Teknik Çizimi">
          <!-- Teknik Çerçeve -->
          <rect x="10" y="10" width="520" height="340" rx="6" stroke="#2B3442" stroke-width="1"/>
          <!-- Silindir Bloğu (01) -->
          <rect x="115" y="45" width="320" height="125" rx="4" stroke="#38A3E8" stroke-width="1.6" fill="#0066B1" fill-opacity="0.06"/>
          <g stroke="#64748B" stroke-width="1" stroke-dasharray="3 2">
            <rect x="135" y="58" width="38" height="96"/>
            <rect x="183" y="58" width="38" height="96"/>
            <rect x="231" y="58" width="38" height="96"/>
            <rect x="279" y="58" width="38" height="96"/>
            <rect x="327" y="58" width="38" height="96"/>
            <rect x="375" y="58" width="38" height="96"/>
          </g>
          <!-- Zamanlama Zinciri & Gergi (05) -->
          <rect x="75" y="52" width="30" height="130" rx="4" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4 3"/>
          <circle cx="90" cy="68" r="13" stroke="#E2E8F0" stroke-width="1.4"/>
          <circle cx="90" cy="175" r="16" stroke="#E2E8F0" stroke-width="1.4"/>
          <!-- Krank Mili (02) -->
          <line x1="85" y1="200" x2="455" y2="200" stroke="#38A3E8" stroke-width="1.5" stroke-dasharray="8 4"/>
          <path d="M125 200 H155 V182 H185 V218 H225 V182 H265 V218 H305 V182 H345 V218 H385 V200 H435" stroke="#E2E8F0" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- Krank Kasnağı / Titreşim Damperi (03) -->
          <circle cx="62" cy="200" r="34" stroke="#E22718" stroke-width="1.8" fill="#E22718" fill-opacity="0.07"/>
          <circle cx="62" cy="200" r="22" stroke="#94A3B8" stroke-width="1.2"/>
          <circle cx="62" cy="200" r="7" stroke="#E2E8F0" stroke-width="1.5"/>
          <!-- Yağ Pompası (04) & Yağ Filtresi (07) -->
          <rect x="135" y="232" width="76" height="36" rx="4" stroke="#38A3E8" stroke-width="1.4"/>
          <rect x="445" y="88" width="52" height="72" rx="6" stroke="#38A3E8" stroke-width="1.4"/>
          <!-- Yağ Karteri (06) -->
          <path d="M115 245 L132 308 H418 L435 245" stroke="#94A3B8" stroke-width="1.6" fill="#1E293B" fill-opacity="0.3"/>
          <rect x="262" y="308" width="24" height="9" rx="2" stroke="#F59E0B" stroke-width="1.4"/>

          <!-- İnteraktif Hotspot Noktaları -->
          ${renderHotspot(275, 45, "01")}
          ${renderHotspot(305, 182, "02")}
          ${renderHotspot(62, 166, "03")}
          ${renderHotspot(173, 250, "04")}
          ${renderHotspot(90, 115, "05")}
          ${renderHotspot(274, 294, "06")}
          ${renderHotspot(471, 124, "07")}
        </svg>
      `;
    }

    if (groupId === "turbo") {
      return `
        <svg viewBox="0 0 540 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Turbo ve Emme Sistemi Teknik Çizimi">
          <rect x="10" y="10" width="520" height="340" rx="6" stroke="#2B3442" stroke-width="1"/>
          <!-- Emme Manifoldu & Swirl Flaps (02) -->
          <rect x="150" y="48" width="290" height="74" rx="10" stroke="#38A3E8" stroke-width="1.7" fill="#0066B1" fill-opacity="0.06"/>
          <g stroke="#94A3B8" stroke-width="1.3">
            <rect x="172" y="122" width="26" height="32"/>
            <rect x="216" y="122" width="26" height="32"/>
            <rect x="260" y="122" width="26" height="32"/>
            <rect x="304" y="122" width="26" height="32"/>
            <rect x="348" y="122" width="26" height="32"/>
            <rect x="392" y="122" width="26" height="32"/>
          </g>
          <!-- MAP Sensörü (06) -->
          <rect x="440" y="68" width="32" height="26" rx="3" stroke="#E22718" stroke-width="1.5"/>
          <!-- EGR Valfi & Soğutucu (03) -->
          <rect x="52" y="70" width="76" height="44" rx="4" stroke="#94A3B8" stroke-width="1.5"/>
          <path d="M128 92 H150" stroke="#E22718" stroke-width="2.2"/>
          <!-- Turboşarj Ünitesi (01) -->
          <g transform="translate(135, 240)">
            <circle cx="0" cy="0" r="52" stroke="#38A3E8" stroke-width="1.8" fill="#0066B1" fill-opacity="0.08"/>
            <circle cx="0" cy="0" r="32" stroke="#94A3B8" stroke-width="1.2"/>
            <circle cx="0" cy="0" r="12" stroke="#E22718" stroke-width="1.6"/>
            <path d="M0 -12 L8 -28 M11 -4 L28 -8 M11 6 L28 12 M0 12 L-8 28 M-11 6 L-28 8 M-11 -4 L-26 -14" stroke="#E2E8F0" stroke-width="1.1"/>
          </g>
          <!-- Turbo-Intercooler Basınç Hortumu (04) -->
          <path d="M187 240 H330 L375 280 H455 V115 H440" stroke="#E22718" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Vakum Basınç Dönüştürücü Selenoid (05) -->
          <rect x="242" y="185" width="66" height="36" rx="4" stroke="#38A3E8" stroke-width="1.4"/>
          <path d="M242 203 H185" stroke="#38A3E8" stroke-width="1.2" stroke-dasharray="4 3"/>

          ${renderHotspot(135, 198, "01")}
          ${renderHotspot(295, 85, "02")}
          ${renderHotspot(90, 92, "03")}
          ${renderHotspot(355, 268, "04")}
          ${renderHotspot(275, 203, "05")}
          ${renderHotspot(456, 81, "06")}
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 540 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Yakıt ve Enjeksiyon Sistemi Teknik Çizimi">
        <rect x="10" y="10" width="520" height="340" rx="6" stroke="#2B3442" stroke-width="1"/>
        <!-- Common Rail Yakıt Rayı (04) -->
        <rect x="125" y="75" width="335" height="24" rx="12" stroke="#E22718" stroke-width="1.8" fill="#E22718" fill-opacity="0.08"/>
        <!-- CP3 Yüksek Basınç Pompası (01) -->
        <rect x="44" y="195" width="84" height="80" rx="6" stroke="#38A3E8" stroke-width="1.8" fill="#0066B1" fill-opacity="0.08"/>
        <circle cx="86" cy="235" r="22" stroke="#E2E8F0" stroke-width="1.4"/>
        <!-- Pompa -> Ray Hattı -->
        <path d="M86 195 V87 H125" stroke="#38A3E8" stroke-width="2.2"/>
        <!-- Yüksek Basınç Rekor Boruları (05) & 6x Piezo Enjektörler (02) -->
        <g>
          ${[160, 214, 268, 322, 376, 430]
            .map(
              (x) => `
            <path d="M${x} 99 V142" stroke="#94A3B8" stroke-width="2"/>
            <rect x="${x - 10}" y="142" width="20" height="88" rx="3" stroke="#E2E8F0" stroke-width="1.4"/>
            <rect x="${x - 4}" y="230" width="8" height="22" stroke="#38A3E8" stroke-width="1.2"/>
            <rect x="${x - 8}" y="252" width="16" height="5" fill="#F59E0B" opacity="0.85"/>
          `
            )
            .join("")}
        </g>
        <!-- Kızdırma Bujisi (06) -->
        <path d="M195 280 V315" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
        <rect x="220" y="290" width="110" height="32" rx="4" stroke="#64748B" stroke-width="1.3"/>

        ${renderHotspot(86, 235, "01")}
        ${renderHotspot(268, 185, "02")}
        ${renderHotspot(322, 254, "03")}
        ${renderHotspot(295, 87, "04")}
        ${renderHotspot(160, 120, "05")}
        ${renderHotspot(195, 298, "06")}
      </svg>
    `;
  }

  function renderHotspot(cx, cy, pos) {
    const isActive = activeEtkPos === pos ? "active" : "";
    return `
      <g class="hotspot-node ${isActive}" data-pos="${pos}" role="button" tabindex="0" aria-label="Parça Pozisyon ${pos}">
        <circle cx="${cx}" cy="${cy}" r="12" fill="#0066B1" stroke="#E2E8F0" stroke-width="1.6"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="700" fill="#FFFFFF" pointer-events="none">${pos}</text>
      </g>
    `;
  }

  function renderEtkCatalog() {
    const group = DATA.etkAssemblies.find((g) => g.id === activeEtkGroup);
    if (!group || !etkTableBody || !etkSvgStage) return;

    if (etkGroupCode) etkGroupCode.textContent = group.etkGroup;
    if (etkDiagramSubtitle) etkDiagramSubtitle.textContent = group.diagramSubtitle;

    etkSvgStage.innerHTML = getEtkBlueprintSvg(group.id);

    const query = etkSearchQuery.trim().toLowerCase();
    const queryNoSpace = query.replace(/\s+/g, "");

    const filteredParts = group.parts.filter((part) => {
      if (!query) return true;
      const oemNoSpace = part.oem.toLowerCase().replace(/\s+/g, "");
      return (
        part.oem.toLowerCase().includes(query) ||
        oemNoSpace.includes(queryNoSpace) ||
        part.name.toLowerCase().includes(query) ||
        part.torque.toLowerCase().includes(query) ||
        part.capacity.toLowerCase().includes(query) ||
        part.notes.toLowerCase().includes(query)
      );
    });

    if (filteredParts.length === 0) {
      etkTableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center;padding:28px;color:var(--text-secondary);">
            Arama kriterine uygun OEM parça bulunamadı. Diğer montaj gruplarını kontrol edebilir veya üst menüdeki genel aramayı kullanabilirsiniz.
          </td>
        </tr>
      `;
      return;
    }

    etkTableBody.innerHTML = filteredParts
      .map((part) => {
        const isHighlighted = part.pos === activeEtkPos ? "row-highlighted" : "";
        return `
          <tr class="${isHighlighted}" data-pos="${escapeHtml(part.pos)}">
            <td><span class="pos-badge">${escapeHtml(part.pos)}</span></td>
            <td>
              <button type="button" class="oem-copy-btn js-copy-oem" data-oem="${escapeHtml(part.oem)}" title="OEM kodunu kopyalamak için tıklayın">
                <span>${escapeHtml(part.oem)}</span>
              </button>
            </td>
            <td>
              <strong>${escapeHtml(part.name)}</strong>
              <span class="part-note">${escapeHtml(part.notes)}</span>
            </td>
            <td class="torque-cell">${escapeHtml(part.torque)}</td>
            <td class="capacity-cell">${escapeHtml(part.capacity)}</td>
          </tr>
        `;
      })
      .join("");
  }

  function renderFluidsReference() {
    if (!fluidsGrid) return;
    fluidsGrid.innerHTML = DATA.fluidsReference
      .map(
        (item) => `
        <div class="fluid-card">
          <span class="fluid-sys">${escapeHtml(item.system)}</span>
          <span class="fluid-spec">${escapeHtml(item.spec)}</span>
          <span class="fluid-cap">${escapeHtml(item.capacity)}</span>
          <span class="fluid-int">Periyot: ${escapeHtml(item.interval)}</span>
        </div>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     4. Global Header Arama (Motor Kodu + OEM Parça Numarası)
     -------------------------------------------------------------------------- */
  function buildGlobalSearchResults(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return [];
    const qNoSpace = q.replace(/\s+/g, "");
    const results = [];

    // 1) M57 Varyantları
    Object.values(DATA.m57Variants).forEach((v) => {
      if (
        v.code.toLowerCase().includes(q) ||
        v.engineName.toLowerCase().includes(q) ||
        v.chassis.toLowerCase().includes(q)
      ) {
        results.push({
          type: "M57D30 Varyant",
          code: v.code,
          title: v.engineName,
          sub: `${v.specs.hp} • ${v.specs.torque} • ${v.chassis}`,
          action: () => {
            selectM57Variant(v.code);
            document.getElementById("m57-ozel")?.scrollIntoView({ behavior: "smooth" });
          }
        });
      }
    });

    // 2) Motor Kataloğu
    DATA.engines.forEach((eng) => {
      if (
        eng.code.toLowerCase().includes(q) ||
        eng.name.toLowerCase().includes(q) ||
        eng.chassis.join(" ").toLowerCase().includes(q)
      ) {
        results.push({
          type: `${eng.category} Motor`,
          code: eng.code,
          title: eng.name,
          sub: `${eng.powerRange} • ${eng.displacement}`,
          action: () => {
            setEngineFilter("Tümü");
            document.getElementById("motor-katalogu")?.scrollIntoView({ behavior: "smooth" });
            openEngineModal(eng.id);
          }
        });
      }
    });

    // 3) OEM ETK Parça Kodları
    DATA.etkAssemblies.forEach((group) => {
      group.parts.forEach((part) => {
        const oemNorm = part.oem.toLowerCase().replace(/\s+/g, "");
        if (
          part.oem.toLowerCase().includes(q) ||
          oemNorm.includes(qNoSpace) ||
          part.name.toLowerCase().includes(q)
        ) {
          results.push({
            type: "OEM Parça",
            code: part.oem,
            title: part.name,
            sub: `${group.title} • ${part.torque}`,
            action: () => {
              selectEtkGroup(group.id, part.pos);
              document.getElementById("teknik-semalar")?.scrollIntoView({ behavior: "smooth" });
            }
          });
        }
      });
    });

    return results.slice(0, 10);
  }

  let currentSearchMatches = [];

  function renderGlobalSearchDropdown(query) {
    if (!globalSearchDropdown) return;
    if (!query.trim()) {
      globalSearchDropdown.classList.remove("open");
      globalSearchDropdown.innerHTML = "";
      return;
    }

    currentSearchMatches = buildGlobalSearchResults(query);
    if (currentSearchMatches.length === 0) {
      globalSearchDropdown.innerHTML = `<div class="search-empty">"${escapeHtml(query)}" için motor kodu veya OEM parça bulunamadı.</div>`;
      globalSearchDropdown.classList.add("open");
      return;
    }

    globalSearchDropdown.innerHTML = currentSearchMatches
      .map(
        (res, idx) => `
        <button type="button" class="search-result-item" data-search-idx="${idx}" role="option">
          <div class="search-res-top">
            <span class="search-res-code">${escapeHtml(res.code)}</span>
            <span class="search-res-type">${escapeHtml(res.type)}</span>
          </div>
          <span class="search-res-title">${escapeHtml(res.title)}</span>
          <span class="search-res-sub">${escapeHtml(res.sub)}</span>
        </button>
      `
      )
      .join("");
    globalSearchDropdown.classList.add("open");
  }

  /* --------------------------------------------------------------------------
     Durum Değiştiriciler
     -------------------------------------------------------------------------- */
  function setEngineFilter(filter) {
    activeEngineFilter = filter;
    filterTabs.forEach((btn) => {
      const isMatch = btn.dataset.filter === filter;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    renderEngineCatalog();
  }

  function selectM57Variant(variantKey) {
    if (!DATA.m57Variants[variantKey]) return;
    activeM57Variant = variantKey;
    m57VariantTabs.forEach((btn) => {
      const isMatch = btn.dataset.variant === variantKey;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    renderM57Variant(variantKey);
  }

  function selectEtkGroup(groupId, pos) {
    activeEtkGroup = groupId;
    activeEtkPos = pos || "01";
    etkGroupTabs.forEach((btn) => {
      const isMatch = btn.dataset.group === groupId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    renderEtkCatalog();
  }

  /* --------------------------------------------------------------------------
     Olay Dinleyicileri (Event Listeners)
     -------------------------------------------------------------------------- */
  filterTabs.forEach((btn) => {
    btn.addEventListener("click", () => setEngineFilter(btn.dataset.filter));
  });

  if (engineGrid) {
    engineGrid.addEventListener("click", (e) => {
      const trigger = e.target.closest(".js-open-engine");
      if (trigger) {
        openEngineModal(trigger.dataset.engineId);
      }
    });
  }

  m57VariantTabs.forEach((btn) => {
    btn.addEventListener("click", () => selectM57Variant(btn.dataset.variant));
  });

  etkGroupTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      etkSearchQuery = "";
      if (etkTableSearch) etkTableSearch.value = "";
      selectEtkGroup(btn.dataset.group, "01");
    });
  });

  if (etkTableSearch) {
    etkTableSearch.addEventListener("input", (e) => {
      etkSearchQuery = e.target.value;
      renderEtkCatalog();
    });
  }

  if (etkSvgStage) {
    etkSvgStage.addEventListener("click", (e) => {
      const node = e.target.closest(".hotspot-node");
      if (node && node.dataset.pos) {
        activeEtkPos = node.dataset.pos;
        renderEtkCatalog();
      }
    });
  }

  if (etkTableBody) {
    etkTableBody.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".js-copy-oem");
      if (copyBtn) {
        e.stopPropagation();
        copyText(copyBtn.dataset.oem);
      }
      const row = e.target.closest("tr[data-pos]");
      if (row) {
        activeEtkPos = row.dataset.pos;
        renderEtkCatalog();
      }
    });
  }

  // Global Search Events
  if (globalSearchInput) {
    globalSearchInput.addEventListener("input", (e) => {
      renderGlobalSearchDropdown(e.target.value);
    });
    globalSearchInput.addEventListener("focus", (e) => {
      if (e.target.value.trim()) {
        renderGlobalSearchDropdown(e.target.value);
      }
    });
  }

  if (globalSearchDropdown) {
    globalSearchDropdown.addEventListener("click", (e) => {
      const item = e.target.closest(".search-result-item");
      if (!item) return;
      const idx = Number(item.dataset.searchIdx);
      const match = currentSearchMatches[idx];
      if (match && typeof match.action === "function") {
        match.action();
        globalSearchDropdown.classList.remove("open");
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (globalSearchWrap && !globalSearchWrap.contains(e.target)) {
      globalSearchDropdown?.classList.remove("open");
    }
  });

  // Modal Events
  if (engineModalClose) {
    engineModalClose.addEventListener("click", closeEngineModal);
  }
  if (engineModalBackdrop) {
    engineModalBackdrop.addEventListener("click", (e) => {
      if (e.target === engineModalBackdrop) closeEngineModal();
      const contactJump = e.target.closest(".js-modal-contact");
      if (contactJump) {
        const vinInput = document.getElementById("vinOrEngine");
        if (vinInput) vinInput.value = contactJump.dataset.engine || "";
        closeEngineModal();
      }
      if (e.target.closest(".js-modal-close-jump")) {
        closeEngineModal();
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeEngineModal();
      globalSearchDropdown?.classList.remove("open");
    }
  });

  // Mobil Menü
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Talep Formu
  if (serviceRequestForm && formFeedback) {
    serviceRequestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const vinOrEngine = document.getElementById("vinOrEngine").value.trim();
      const requestType = document.getElementById("requestType").value;
      const message = document.getElementById("message").value.trim();

      if (!fullName || !phone || !vinOrEngine || !message) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Lütfen Ad Soyad, Telefon, Şasi/Motor Kodu ve Mesaj alanlarının tamamını eksiksiz doldurunuz.";
        return;
      }

      const waText = encodeURIComponent(
        `Merhaba Ali Turan Bey, ATP Fast Garage web sitesinden talep oluşturuyorum.\n` +
        `• Ad Soyad: ${fullName}\n` +
        `• Telefon: ${phone}\n` +
        `• Şasi / Motor Kodu: ${vinOrEngine}\n` +
        `• Talep Türü: ${requestType}\n` +
        `• Mesaj: ${message}`
      );
      const waUrl = `https://wa.me/905334124211?text=${waText}`;

      formFeedback.className = "form-feedback success";
      formFeedback.innerHTML = `
        <strong>Talebiniz başarıyla hazırlandı (${escapeHtml(fullName)}).</strong><br />
        Bilgilerinizi tek tıkla doğrudan Ali Turan Parlakkaya'nın WhatsApp hattına iletmek için aşağıdaki bağlantıyı kullanabilirsiniz:<br />
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="margin-top:10px;padding:8px 14px;font-size:13px;">
          WhatsApp ile Hemen İlet (+90 533 412 42 11)
        </a>
      `;
      showToast("Talep özetiniz başarıyla oluşturuldu.");
      serviceRequestForm.reset();
    });
  }

  // Scroll-Spy Aktif Menü Takibi
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  window.addEventListener(
    "scroll",
    () => {
      let currentId = "ana-sayfa";
      const scrollY = window.scrollY + 130;
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop) {
          currentId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        const hrefId = link.getAttribute("href").replace("#", "");
        link.classList.toggle("active", hrefId === currentId);
      });
    },
    { passive: true }
  );

  /* --------------------------------------------------------------------------
     İlk Yükleme (Initialization)
     -------------------------------------------------------------------------- */
  updateFilterCounts();
  renderEngineCatalog();
  renderM57Variant(activeM57Variant);
  renderEtkCatalog();
  renderFluidsReference();
})();
