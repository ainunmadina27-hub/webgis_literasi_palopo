// Logika Interaktif Aplikasi WebGIS & Direktori Literasi Kota Palopo (Proyek UAS 13)
(function () {
  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));

  // === NAVBAR MOBILE & DARK MODE TOGGLE ===
  const burger = document.getElementById("bg");
  const menu = document.getElementById("mn");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
  }

  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("literasi_palopo_theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("literasi_palopo_theme", next);
    });
  }

  const dataset = getDatasetLiterasi();

  // =========================================================================
  // HALAMAN 1: BERANDA & PETA INTERAKTIF LEAFLET.JS (index.html)
  // =========================================================================
  const mapContainer = document.getElementById("leaflet-map");
  if (mapContainer && typeof L !== "undefined") {
    // Hitung statistik ringkasan
    const countTotal = dataset.length;
    const countTBM = dataset.filter((d) => d.kategori_literasi === "Taman Baca/TBM").length;
    const countPerpus = dataset.filter((d) => d.kategori_literasi === "Perpustakaan").length;
    const countPojok = dataset.filter((d) => d.kategori_literasi === "Pojok Baca Publik").length;
    const countKomunitas = dataset.filter((d) => d.kategori_literasi === "Komunitas Literasi").length;

    const elTotal = document.getElementById("stat-total");
    const elTBM = document.getElementById("stat-tbm");
    const elPerpus = document.getElementById("stat-perpus");
    const elPojokKom = document.getElementById("stat-pojok-komunitas");
    if (elTotal) elTotal.textContent = countTotal;
    if (elTBM) elTBM.textContent = countTBM;
    if (elPerpus) elPerpus.textContent = countPerpus;
    if (elPojokKom) elPojokKom.textContent = countPojok + countKomunitas;

    // Inisialisasi Peta Leaflet berpusat di Kota Palopo
    const map = L.map("leaflet-map").setView([-2.9926, 120.1969], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors | WebGIS Literasi Kota Palopo'
    }).addTo(map);

    let markersLayer = L.layerGroup().addTo(map);

    let routingControl = null;

window.tampilkanRuteLangsung = function (destLat, destLng, destName) {
  const statusEl = document.getElementById("map-visible-count");

  if (!navigator.geolocation) {
    alert("Browser tidak mendukung geolokasi.");
    return;
  }

  if (statusEl) statusEl.textContent = `Mencari lokasi akurat untuk rute ke ${destName}...`;

  navigator.geolocation.getCurrentPosition(
    function (pos) {
      const userLat = pos.coords.latitude;
      const userLng = pos.coords.longitude;
      const acc = Math.round(pos.coords.accuracy);

      if (routingControl) {
        map.removeControl(routingControl);
      }

      routingControl = L.Routing.control({
        waypoints: [
          L.latLng(userLat, userLng),
          L.latLng(destLat, destLng)
        ],
        show: false,
        addWaypoints: false,
        routeWhileDragging: true,
        showAlternatives: false,
        fitSelectedRoutes: true,
        lineOptions: {
          styles: [{ color: "#2563eb", opacity: 0.9, weight: 6 }]
        },
        createMarker: function (i, wp) {
          if (i === 0) {
            return L.marker(wp.latLng, { draggable: true })
              .bindPopup(
                `<b>Lokasi Anda</b><br>Akurasi browser: ±${acc} m<br><small>Geser pin ini jika titik kurang pas.</small>`
              )
              .openPopup();
          }
          return null;
        }
      })
      .on("routesfound", function () {
        if (statusEl) {
          statusEl.textContent = `Rute ke ${destName} ditampilkan (akurasi ±${acc} m)`;
        }
      })
      .addTo(map);
    },
    function () {
      if (statusEl) statusEl.textContent = "Izin lokasi ditolak.";
      alert("Izin lokasi ditolak. Pastikan Location di pengaturan Windows & browser aktif.");
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
  );
};

    function renderMarkers(filterCat = "all", filterKec = "") {
      markersLayer.clearLayers();
      const filtered = dataset.filter((item) => {
        const matchCat = filterCat === "all" || item.kategori_literasi === filterCat;
        const matchKec = !filterKec || item.kecamatan === filterKec;
        return matchCat && matchKec;
      });

      const countLabel = document.getElementById("map-visible-count");
      if (countLabel) countLabel.textContent = `${filtered.length} titik ditampilkan`;

      const bounds = [];
      filtered.forEach((item) => {
        if (isNaN(item.latitude) || isNaN(item.longitude)) return;
        const meta = getCategoryMeta(item.kategori_literasi);
        const icon = L.divIcon({
          className: "",
          html: `<div class="custom-pin" style="background:${meta.hex}" title="${esc(item.nama_ruang_literasi)}">•</div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          popupAnchor: [0, -12]
        });

        const marker = L.marker([item.latitude, item.longitude], { icon }).addTo(markersLayer);
        const imgUrl = resolvePhotoUrl(item.url_foto_suasana, item.kategori_literasi);
        const fallbackUrl = getFallbackImage(item.kategori_literasi);
        const popupHtml = `
          <div class="popup-card">
          <img src="${esc(imgUrl)}"
          alt="Foto ${esc(item.nama_ruang_literasi)}"
          class="popup-img"
          loading="lazy"
          referrerpolicy="no-referrer"
          onerror="this.onerror=null;this.src='${esc(fallbackUrl)}';">
            <span class="badge ${meta.badgeClass}">${esc(item.kategori_literasi)}</span>
            <h4>${esc(item.nama_ruang_literasi)}</h4>
            <p><strong>Kecamatan:</strong> ${esc(item.kecamatan)}<br>
            <strong>Akses:</strong> ${esc(item.akses_kunjungan)}<br>
            <strong>Jadwal:</strong> ${esc(item.jadwal_operasional)}</p>
            <div class="popup-actions">
              <a class="popup-btn" href="detail-literasi.html?id=${encodeURIComponent(item.id_literasi)}">Lihat Detail Ruang &rarr;</a>
              <button type="button" class="popup-btn popup-btn-route" onclick="tampilkanRuteLangsung(${item.latitude}, ${item.longitude}, '${esc(item.nama_ruang_literasi)}')">Tampilkan Rute di Peta &rarr;</button>
            </div>
          </div>
        `;
        marker.bindPopup(popupHtml);
        bounds.push([item.latitude, item.longitude]);
      });

      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
      }
    }

    // Populate dropdown kecamatan di peta
    const mapKecSelect = document.getElementById("map-filter-kec");
    if (mapKecSelect) {
      KECAMATAN_PALOPO.forEach((k) => {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = `Kec. ${k}`;
        mapKecSelect.appendChild(opt);
      });
      mapKecSelect.addEventListener("change", () => {
        const activeChip = document.querySelector(".chip.on");
        const cat = activeChip ? activeChip.dataset.c : "all";
        renderMarkers(cat, mapKecSelect.value);
      });
    }

    document.querySelectorAll(".chip[data-c]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".chip[data-c]").forEach((b) => b.classList.remove("on"));
        btn.classList.add("on");
        const kecVal = mapKecSelect ? mapKecSelect.value : "";
        renderMarkers(btn.dataset.c, kecVal);
      });
    });

    renderMarkers("all", "");
  }

  // =========================================================================
  // HALAMAN 2: KATALOG RUANG LITERASI & FILTER MULTI-KRITERIA (katalog-literasi.html)
  // =========================================================================
  const katalogGrid = document.getElementById("katalog-grid");
  if (katalogGrid) {
    const searchInput = document.getElementById("filter-search");
    const kecSelect = document.getElementById("filter-kecamatan");
    const catSelect = document.getElementById("filter-kategori");
    const aksesSelect = document.getElementById("filter-akses");
    const resetBtn = document.getElementById("filter-reset");
    const resultInfo = document.getElementById("katalog-count");

    KECAMATAN_PALOPO.forEach((k) => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = `Kec. ${k}`;
      kecSelect.appendChild(opt);
    });

    function renderKatalog() {
      const q = (searchInput.value || "").trim().toLowerCase();
      const kec = kecSelect.value;
      const cat = catSelect.value;
      const akses = aksesSelect.value;

      const filtered = dataset.filter((item) => {
        const matchQ =
          !q ||
          item.nama_ruang_literasi.toLowerCase().includes(q) ||
          item.fokus_koleksi_kegiatan.toLowerCase().includes(q) ||
          item.kecamatan.toLowerCase().includes(q) ||
          item.id_literasi.toLowerCase().includes(q);
        const matchKec = !kec || item.kecamatan === kec;
        const matchCat = !cat || item.kategori_literasi === cat;
        const matchAkses = !akses || item.akses_kunjungan === akses;
        return matchQ && matchKec && matchCat && matchAkses;
      });

      resultInfo.textContent = `Menampilkan ${filtered.length} dari ${dataset.length} titik literasi`;

      if (filtered.length === 0) {
        katalogGrid.innerHTML = `<div class="empty" style="grid-column:1/-1">Tidak ada ruang literasi yang sesuai dengan kriteria filter Anda. Coba ubah kata kunci atau reset filter.</div>`;
        return;
      }

      katalogGrid.innerHTML = filtered
        .map((item) => {
          const meta = getCategoryMeta(item.kategori_literasi);
          const aksesBadge = getAccessBadgeClass(item.akses_kunjungan);
          const imgUrl = resolvePhotoUrl(item.url_foto_suasana, item.kategori_literasi);
          const fallbackUrl = getFallbackImage(item.kategori_literasi);

          return `
            <article class="card">
              <img src="${esc(imgUrl)}" alt="Foto ${esc(item.nama_ruang_literasi)}" loading="lazy"
                  referrerpolicy="no-referrer"
                   onerror="this.onerror=null;this.src='${esc(fallbackUrl)}';">
              <div class="bd">
                <div class="row">
                  <span class="badge ${meta.badgeClass}">${esc(item.kategori_literasi)}</span>
                  <span class="code">${esc(item.id_literasi)}</span>
                </div>
                <h3>${esc(item.nama_ruang_literasi)}</h3>
                <div class="sm">📍 Kec. ${esc(item.kecamatan)} · <span class="badge ${aksesBadge}" style="padding:2px 7px;font-size:11px">${esc(item.akses_kunjungan)}</span></div>
                <p class="line-clamp-2" title="${esc(item.fokus_koleksi_kegiatan)}">${esc(item.fokus_koleksi_kegiatan)}</p>
                <div class="sm">🕒 ${esc(item.jadwal_operasional)}</div>
                <div class="acts">
                  <a class="ab p" href="detail-literasi.html?id=${encodeURIComponent(item.id_literasi)}">Lihat Detail</a>
                  <a class="ab" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${item.latitude},${item.longitude}">Google Maps &rarr;</a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    searchInput.addEventListener("input", renderKatalog);
    kecSelect.addEventListener("change", renderKatalog);
    catSelect.addEventListener("change", renderKatalog);
    aksesSelect.addEventListener("change", renderKatalog);
    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      kecSelect.value = "";
      catSelect.value = "";
      aksesSelect.value = "";
      renderKatalog();
    });

    renderKatalog();
  }

  // =========================================================================
  // HALAMAN 3: DETAIL TITIK LITERASI (detail-literasi.html)
  // =========================================================================
  const detailContainer = document.getElementById("detail-container");
  if (detailContainer) {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    const item = dataset.find((d) => d.id_literasi === idParam) || dataset[0];

    if (!item) {
      detailContainer.innerHTML = `<div class="empty">Data ruang literasi tidak ditemukan.</div>`;
    } else {
      const meta = getCategoryMeta(item.kategori_literasi);
      const aksesBadge = getAccessBadgeClass(item.akses_kunjungan);
      const imgUrl = resolvePhotoUrl(item.url_foto_suasana, item.kategori_literasi);
      const fallbackUrl = getFallbackImage(item.kategori_literasi);
      const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${item.latitude},${item.longitude}`;

      const heroTitle = document.getElementById("detail-hero-title");
      const heroSub = document.getElementById("detail-hero-sub");
      if (heroTitle) heroTitle.textContent = item.nama_ruang_literasi;
      if (heroSub) heroSub.textContent = `${item.kategori_literasi} · Kecamatan ${item.kecamatan}, Kota Palopo`;

      detailContainer.innerHTML = `
        <div class="dg">
          <div class="stack">
            <img class="detail-cover" src="${esc(imgUrl)}" alt="Foto suasana ${esc(item.nama_ruang_literasi)}"
                 onerror="this.onerror=null;this.src='${esc(fallbackUrl)}';">
            <div>
              <span class="badge ${meta.badgeClass}">${esc(item.kategori_literasi)}</span>
              <span class="badge ${aksesBadge}">${esc(item.akses_kunjungan)}</span>
              <span class="code">${esc(item.id_literasi)}</span>
              <h2 style="margin:10px 0 6px;color:var(--navy)">${esc(item.nama_ruang_literasi)}</h2>
              <p class="sm">Dokumentasi lapangan Proyek UAS 13 — Pemetaan Ruang Literasi Kota Palopo.</p>
            </div>

            <div class="box">
              <span class="lbl">Fokus Koleksi & Kegiatan Utama</span>
              <p style="line-height:1.65">${esc(item.fokus_koleksi_kegiatan)}</p>
            </div>

            <div>
              <h3 class="h4">Fasilitas & Aksesibilitas Pendukung</h3>
              <div class="fac">
                <div>✅ Area Baca & Rak Koleksi</div>
                <div>✅ Status: ${esc(item.akses_kunjungan)}</div>
                <div>✅ Wilayah: Kec. ${esc(item.kecamatan)}</div>
                <div>✅ Terverifikasi GPS Lapangan</div>
              </div>
            </div>
          </div>

          <aside class="panel" style="padding:16px">
            <h3 class="h4">Informasi Operasional & Lokasi</h3>
            <div id="detail-leaflet-map"></div>

            <div class="k">ID Literasi (Kamus Data Baku)</div>
            <p class="v co">${esc(item.id_literasi)}</p>

            <div class="k">Jadwal Operasional</div>
            <p class="v">${esc(item.jadwal_operasional)}</p>

            <div class="k">Akses Kunjungan</div>
            <p class="v">${esc(item.akses_kunjungan)}</p>

            <div class="k">Kecamatan</div>
            <p class="v">Kecamatan ${esc(item.kecamatan)}, Kota Palopo</p>

            <div class="k">Koordinat GPS (Latitude, Longitude)</div>
            <p class="v co">${item.latitude.toFixed(6)}, ${item.longitude.toFixed(6)}</p>

            <div class="k">Tautan Dokumentasi Asli</div>
            <p class="v"><a href="${esc(item.url_foto_suasana)}" target="_blank" rel="noopener" style="color:var(--bt);text-decoration:underline;font-size:13px">Buka Foto Dokumentasi di Google Drive &nearr;</a></p>

            <div class="btns" style="margin-top:16px">
              <button class="ab" id="btn-copy-coord" type="button">📋 Salin Koordinat</button>
              <a class="ab p" href="${gmapsUrl}" target="_blank" rel="noopener">🗺️ Buka Rute di Google Maps</a>
            </div>
            <div class="note" id="copy-status" role="status"></div>
          </aside>
        </div>
      `;

      // Render mini map Leaflet
      if (typeof L !== "undefined") {
        const miniMap = L.map("detail-leaflet-map").setView([item.latitude, item.longitude], 15);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap"
        }).addTo(miniMap);
        L.marker([item.latitude, item.longitude])
          .addTo(miniMap)
          .bindPopup(`<b>${esc(item.nama_ruang_literasi)}</b><br>Kec. ${esc(item.kecamatan)}`)
          .openPopup();
      }

      const copyBtn = document.getElementById("btn-copy-coord");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const coordText = `${item.latitude.toFixed(6)}, ${item.longitude.toFixed(6)}`;
          try {
            await navigator.clipboard.writeText(coordText);
            document.getElementById("copy-status").textContent = `Koordinat (${coordText}) berhasil disalin ke clipboard.`;
          } catch (e) {
            document.getElementById("copy-status").textContent = `Salin manual: ${coordText}`;
          }
        });
      }
    }
  }

  // =========================================================================
  // HALAMAN 4: DASBOR STATISTIK CHART.JS & EKSPOR CSV/JSON (statistik-literasi.html)
  // =========================================================================
  const chartKecCanvas = document.getElementById("chart-kecamatan");
  if (chartKecCanvas && typeof Chart !== "undefined") {
    // Hitung per kecamatan (9 kecamatan baku)
    const kecCounts = KECAMATAN_PALOPO.map(
      (kec) => dataset.filter((d) => d.kecamatan === kec).length
    );

    new Chart(chartKecCanvas, {
      type: "bar",
      data: {
        labels: KECAMATAN_PALOPO,
        datasets: [
          {
            label: "Jumlah Ruang Literasi",
            data: kecCounts,
            backgroundColor: "#3b38a0",
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 }
          }
        }
      }
    });

    // Hitung per kategori
    const categories = ["Perpustakaan", "Taman Baca/TBM", "Pojok Baca Publik", "Komunitas Literasi"];
    const catCounts = categories.map(
      (c) => dataset.filter((d) => d.kategori_literasi === c).length
    );

    const chartCatCanvas = document.getElementById("chart-kategori");
    if (chartCatCanvas) {
      new Chart(chartCatCanvas, {
        type: "doughnut",
        data: {
          labels: categories,
          datasets: [
            {
              data: catCounts,
              backgroundColor: ["#2450be", "#166e50", "#a84e14", "#6b21a8"]
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "bottom" }
          }
        }
      });
    }

    // Render tabel pratinjau dataset
    const tbody = document.getElementById("dataset-tbody");
    const totalBadge = document.getElementById("table-total-badge");
    if (totalBadge) totalBadge.textContent = `${dataset.length} Baris Data Valid`;

    if (tbody) {
      tbody.innerHTML = dataset
        .map(
          (row, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td><code>${esc(row.id_literasi)}</code></td>
            <td><strong>${esc(row.nama_ruang_literasi)}</strong></td>
            <td>${esc(row.kategori_literasi)}</td>
            <td>${esc(row.kecamatan)}</td>
            <td>${row.latitude.toFixed(6)}</td>
            <td>${row.longitude.toFixed(6)}</td>
            <td>${esc(row.akses_kunjungan)}</td>
            <td style="max-width:260px">${esc(row.fokus_koleksi_kegiatan)}</td>
            <td>${esc(row.jadwal_operasional)}</td>
          </tr>
        `
        )
        .join("");
    }

    // Export JSON
    const btnJson = document.getElementById("btn-export-json");
    if (btnJson) {
      btnJson.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(dataset, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "dataset_literasi_palopo.json";
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    // Export CSV
    const btnCsv = document.getElementById("btn-export-csv");
    if (btnCsv) {
      btnCsv.addEventListener("click", () => {
        const headers = [
          "id_literasi",
          "nama_ruang_literasi",
          "kategori_literasi",
          "kecamatan",
          "latitude",
          "longitude",
          "akses_kunjungan",
          "fokus_koleksi_kegiatan",
          "jadwal_operasional",
          "url_foto_suasana"
        ];
        const csvRows = [headers.join(",")];
        dataset.forEach((item) => {
          const vals = headers.map((h) => {
            const val = String(item[h] ?? "").replace(/"/g, '""');
            return `"${val}"`;
          });
          csvRows.push(vals.join(","));
        });
        const blob = new Blob(["\uFEFF" + csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "dataset_literasi_palopo.csv";
        a.click();
        URL.revokeObjectURL(url);
      });
    }
  }

  // =========================================================================
  // HALAMAN 5: FORMULIR KONTRIBUSI GPS & UJI USABILITY SUS (tambah-literasi.html)
  // =========================================================================
  const formLiterasi = document.getElementById("form-tambah-literasi");
  if (formLiterasi) {
    const kecInput = document.getElementById("inp-kecamatan");
    KECAMATAN_PALOPO.forEach((k) => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = k;
      kecInput.appendChild(opt);
    });

    // Geolocation API otomatis
    const btnGps = document.getElementById("btn-get-gps");
    const gpsStatus = document.getElementById("gps-status");
    if (btnGps) {
      btnGps.addEventListener("click", () => {
        if (!navigator.geolocation) {
          gpsStatus.textContent = "Browser Anda tidak mendukung Geolocation API.";
          return;
        }
        gpsStatus.textContent = "Mengambil koordinat GPS perangkat...";
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            document.getElementById("inp-lat").value = pos.coords.latitude.toFixed(6);
            document.getElementById("inp-lng").value = pos.coords.longitude.toFixed(6);
            gpsStatus.textContent = `Koordinat berhasil diperoleh (akurasi ±${Math.round(pos.coords.accuracy)} meter).`;
          },
          (err) => {
            gpsStatus.textContent = `Gagal mengambil GPS (${err.message}). Silakan masukkan koordinat secara manual.`;
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      });
    }

    formLiterasi.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nextNum = String(getDatasetLiterasi().length + 1).padStart(3, "0");
      const newEntry = {
        id_literasi: `LIT-PLP-Kontribusi-${nextNum}`,
        nama_ruang_literasi: document.getElementById("inp-nama").value.trim(),
        kategori_literasi: document.getElementById("inp-kategori").value,
        kecamatan: document.getElementById("inp-kecamatan").value,
        latitude: parseFloat(document.getElementById("inp-lat").value),
        longitude: parseFloat(document.getElementById("inp-lng").value),
        akses_kunjungan: document.getElementById("inp-akses").value,
        fokus_koleksi_kegiatan: document.getElementById("inp-fokus").value.trim(),
        jadwal_operasional: document.getElementById("inp-jadwal").value.trim(),
        url_foto_suasana:
          document.getElementById("inp-foto").value.trim() ||
          getFallbackImage(document.getElementById("inp-kategori").value)
      };

      addTitikLiterasi(newEntry);
      try {
    await fetch("https://formspree.io/f/mbgybajl", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEntry)
    });
  } catch (err) {
    console.error("Gagal mengirim ke Formspree:", err);
  }
      const alertBox = document.getElementById("form-literasi-result");
      alertBox.style.display = "block";
      alertBox.innerHTML = `✅ Data <strong>${esc(newEntry.nama_ruang_literasi)}</strong> (${esc(newEntry.id_literasi)}) berhasil disimpan! Data otomatis tampil di <a href="index.html" style="text-decoration:underline">Peta Beranda</a>, <a href="katalog-literasi.html" style="text-decoration:underline">Katalog</a>, dan <a href="statistik-literasi.html" style="text-decoration:underline">Statistik</a>.`;
      formLiterasi.reset();
    });
  }

  // Kuesioner System Usability Scale (SUS) — 10 Pernyataan Standar
  const susContainer = document.getElementById("sus-questions-container");
  const formSus = document.getElementById("form-sus");
  if (susContainer && formSus) {
    const SUS_QUESTIONS = [
      "1. Saya pikir saya akan sering menggunakan website direktori ruang literasi ini.",
      "2. Saya merasa website ini terlalu rumit untuk digunakan.",
      "3. Saya merasa website direktori literasi ini mudah digunakan.",
      "4. Saya merasa membutuhkan bantuan teknis dari orang lain untuk dapat menggunakan website ini.",
      "5. Saya merasa berbagai fitur (peta, katalog, filter, statistik) terintegrasi dengan baik.",
      "6. Saya merasa terlalu banyak ketidakkonsistenan pada tampilan dan navigasi website ini.",
      "7. Saya membayangkan kebanyakan orang akan cepat belajar menggunakan website ini.",
      "8. Saya merasa website ini sangat canggung/membingungkan saat digunakan.",
      "9. Saya merasa sangat percaya diri saat menavigasi dan mencari data di website ini.",
      "10. Saya perlu mempelajari banyak hal terlebih dahulu sebelum dapat menggunakan website ini."
    ];

    susContainer.innerHTML = SUS_QUESTIONS.map(
      (q, idx) => `
      <div class="sus-item">
        <div class="sus-q">${q}</div>
        <div class="sus-scale">
          <span class="sm">1 = Sangat Tidak Setuju</span>
          <div class="sus-options">
            ${[1, 2, 3, 4, 5]
              .map(
                (val) => `
              <label>
                <input type="radio" name="sus_q${idx + 1}" value="${val}" required>
                <span>${val}</span>
              </label>
            `
              )
              .join("")}
          </div>
          <span class="sm">5 = Sangat Setuju</span>
        </div>
      </div>
    `
    ).join("");

    let isSendingSus = false;

    formSus.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (isSendingSus) return;

      const susRes = document.getElementById("sus-result");
      const submitBtn = formSus.querySelector('button[type="submit"]');
      const nama = (document.getElementById("sus-nama")?.value || "").trim();
      const peran = document.getElementById("sus-peran")?.value || "";

      let sum = 0;
      const answers = [];
      for (let i = 1; i <= 10; i++) {
        const checked = formSus.querySelector(`input[name="sus_q${i}"]:checked`);
        if (!checked) {
          susRes.style.display = "block";
          susRes.innerHTML = `⚠️ Mohon lengkapi pernyataan SUS nomor <strong>${i}</strong> terlebih dahulu.`;
          return;
        }
        const val = parseInt(checked.value, 10);
        answers.push(val);
        // Rumus baku SUS: item ganjil (skor - 1), item genap (5 - skor)
        if (i % 2 === 1) {
          sum += val - 1;
        } else {
          sum += 5 - val;
        }
      }

      const susScore = Number((sum * 2.5).toFixed(2));
      let grade = "Kurang (Perlu Perbaikan)";
      if (susScore >= 80.3) grade = "Sangat Baik (Grade A — Excellent)";
      else if (susScore >= 68) grade = "Baik / Layak Digunakan (Grade B/C — Above Average)";
      else if (susScore >= 51) grade = "Cukup (Grade D — Marginal)";

      const waktu = new Date().toISOString();
      const dataSus = {
        nama_responden: nama || "Anonim",
        peran_responden: peran,
        jawaban_sus_1_sampai_10: answers.join(", "),
        jawaban_sus_array: answers,
        skor_sus: susScore,
        kategori_skor: grade,
        waktu_pengisian: waktu,
        _subject: `Hasil SUS Literasi Palopo - ${nama || "Anonim"} (${susScore})`
      };

      isSendingSus = true;
      if (submitBtn) submitBtn.disabled = true;

      try {
        const res = await fetch("https://formspree.io/f/xpprnjae", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(dataSus)
        });

        const resultData = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(resultData.error || `HTTP ${res.status}`);
        }

        const savedSus = JSON.parse(localStorage.getItem(STORAGE_KEY_SUS) || "[]");
        savedSus.push({
          nama: dataSus.nama_responden,
          peran: dataSus.peran_responden,
          skor: susScore,
          kategori: grade,
          jawaban: answers,
          waktu
        });
        localStorage.setItem(STORAGE_KEY_SUS, JSON.stringify(savedSus));

        susRes.style.display = "block";
        susRes.innerHTML = `
          🎉 <strong>Terima kasih! Evaluasi SUS Anda berhasil terkirim ke Formspree.</strong><br>
          Skor SUS Anda: <strong style="font-size:18px">${susScore.toFixed(1)} / 100</strong> — Kategori: <strong>${grade}</strong>.<br>
          <small>Total responden uji coba tersimpan di sesi browser ini: ${savedSus.length} responden.</small>
        `;
        formSus.reset();
      } catch (err) {
        console.error("Gagal mengirim hasil SUS ke Formspree:", err);
        susRes.style.display = "block";
        susRes.innerHTML = `
          ❌ <strong>Pengiriman hasil SUS gagal</strong> (${err.message}). Jawaban Anda tetap dipertahankan di form—silakan periksa koneksi/endpoint Formspree lalu coba kirim ulang.
        `;
      } finally {
        isSendingSus = false;
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
})();
