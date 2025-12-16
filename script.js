// ===================== NAVIGASI INTERAKTIF =====================
function showSection(sectionId) {
    // Sembunyikan semua section
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    // Hapus aktif dari nav link
    document.querySelectorAll('.nav-item').forEach(nav => {
        nav.classList.remove('active');
    });

    // Tampilkan section yang dipilih
    document.getElementById(sectionId).classList.add('active');
    
    // Set aktif pada tombol nav yang sesuai
    const navs = document.querySelectorAll('.nav-item');
    if(sectionId === 'dashboard') navs[0].classList.add('active');
    if(sectionId === 'data') navs[1].classList.add('active');
    if(sectionId === 'ahp') navs[2].classList.add('active');
    if(sectionId === 'saw') navs[3].classList.add('active');
}

// ===================== DATA & INIT =====================
const criteriaMeta = [
    { code: "C1", name: "Connection Speed", type: "benefit" },
    { code: "C2", name: "Network Reliability", type: "benefit" },
    { code: "C3", name: "Price", type: "cost" },
    { code: "C4", name: "Customer Service Quality", type: "benefit" },
    { code: "C5", name: "Coverage Area", type: "benefit" },
];

let sawWeights = [0.262, 0.161, 0.416, 0.062, 0.098]; // Default awal

const nCriteria = 5;
let ahpMatrix = [
    [1,    2,    1/2,  4,   3],
    [1/2,  1,    1/3,  3,   2],
    [2,    3,    1,    5,   4],
    [1/4,  1/3,  1/5,  1,   1/2],
    [1/3,  1/2,  1/4,  2,   1]
];

// DATA LENGKAP 45 PROVIDER
const initialProviders = [
    { name: "Indihome 1",   speed: 100, reliability: 98, price: 350000, cs: 4, coverage: 95 },
    { name: "Indihome 2",   speed: 50,  reliability: 88, price: 220000, cs: 3, coverage: 75 },
    { name: "Indihome 3",   speed: 150, reliability: 97, price: 480000, cs: 4, coverage: 94 },
    { name: "Indihome 4",   speed: 60,  reliability: 90, price: 290000, cs: 3, coverage: 80 },
    { name: "Indihome 5",   speed: 250, reliability: 99, price: 650000, cs: 5, coverage: 98 },
    { name: "Indihome 6",   speed: 75,  reliability: 91, price: 310000, cs: 3, coverage: 87 },
    { name: "Indihome 7",   speed: 130, reliability: 96, price: 450000, cs: 4, coverage: 92 },
    { name: "Biznet 1",     speed: 200, reliability: 97, price: 450000, cs: 4, coverage: 90 },
    { name: "Biznet 2",     speed: 100, reliability: 96, price: 420000, cs: 4, coverage: 92 },
    { name: "Biznet 3",     speed: 300, reliability: 99, price: 700000, cs: 5, coverage: 99 },
    { name: "Biznet 4",     speed: 180, reliability: 97, price: 480000, cs: 4, coverage: 93 },
    { name: "Biznet 5",     speed: 140, reliability: 95, price: 430000, cs: 4, coverage: 90 },
    { name: "Biznet 6",     speed: 220, reliability: 98, price: 600000, cs: 5, coverage: 96 },
    { name: "Biznet 7",     speed: 160, reliability: 97, price: 500000, cs: 4, coverage: 94 },
    { name: "Solnet 1",     speed: 50,  reliability: 92, price: 250000, cs: 3, coverage: 80 },
    { name: "Solnet 2",     speed: 40,  reliability: 85, price: 180000, cs: 2, coverage: 65 },
    { name: "Solnet 3",     speed: 75,  reliability: 93, price: 330000, cs: 3, coverage: 86 },
    { name: "Solnet 4",     speed: 55,  reliability: 88, price: 260000, cs: 3, coverage: 79 },
    { name: "Solnet 5",     speed: 35,  reliability: 86, price: 195000, cs: 2, coverage: 68 },
    { name: "Solnet 6",     speed: 65,  reliability: 90, price: 290000, cs: 3, coverage: 82 },
    { name: "Solnet 7",     speed: 48,  reliability: 87, price: 240000, cs: 3, coverage: 77 },
    { name: "MyRepublic 1", speed: 150, reliability: 95, price: 400000, cs: 4, coverage: 88 },
    { name: "MyRepublic 2", speed: 250, reliability: 98, price: 550000, cs: 5, coverage: 97 },
    { name: "MyRepublic 3", speed: 100, reliability: 95, price: 360000, cs: 4, coverage: 90 },
    { name: "MyRepublic 4", speed: 130, reliability: 94, price: 420000, cs: 4, coverage: 89 },
    { name: "MyRepublic 5", speed: 90,  reliability: 92, price: 340000, cs: 3, coverage: 85 },
    { name: "MyRepublic 6", speed: 170, reliability: 96, price: 490000, cs: 4, coverage: 92 },
    { name: "FirstMedia 1", speed: 120, reliability: 94, price: 380000, cs: 3, coverage: 85 },
    { name: "FirstMedia 2", speed: 80,  reliability: 91, price: 320000, cs: 3, coverage: 83 },
    { name: "FirstMedia 3", speed: 200, reliability: 96, price: 520000, cs: 4, coverage: 91 },
    { name: "FirstMedia 4", speed: 110, reliability: 93, price: 390000, cs: 3, coverage: 86 },
    { name: "FirstMedia 5", speed: 60,  reliability: 89, price: 300000, cs: 3, coverage: 80 },
    { name: "FirstMedia 6", speed: 95,  reliability: 93, price: 370000, cs: 3, coverage: 88 },
    { name: "CBN 1",        speed: 80,  reliability: 90, price: 300000, cs: 3, coverage: 82 },
    { name: "CBN 2",        speed: 60,  reliability: 89, price: 280000, cs: 3, coverage: 78 },
    { name: "CBN 3",        speed: 90,  reliability: 92, price: 340000, cs: 3, coverage: 84 },
    { name: "CBN 4",        speed: 70,  reliability: 90, price: 310000, cs: 3, coverage: 81 },
    { name: "CBN 5",        speed: 45,  reliability: 88, price: 250000, cs: 2, coverage: 76 },
    { name: "CBN 6",        speed: 85,  reliability: 91, price: 330000, cs: 3, coverage: 83 },
    { name: "Xl Home 1",    speed: 30,  reliability: 86, price: 200000, cs: 2, coverage: 70 },
    { name: "Xl Home 2",    speed: 25,  reliability: 84, price: 175000, cs: 2, coverage: 60 },
    { name: "Xl Home 3",    speed: 40,  reliability: 87, price: 210000, cs: 2, coverage: 71 },
    { name: "Xl Home 4",    speed: 20,  reliability: 82, price: 160000, cs: 1, coverage: 55 },
    { name: "Xl Home 5",    speed: 15,  reliability: 80, price: 150000, cs: 1, coverage: 50 },
    { name: "Xl Home 6",    speed: 28,  reliability: 85, price: 190000, cs: 2, coverage: 66 },
];

// ===================== FUNGSI RENDER TABEL AHP =====================
function renderAhpTable() {
    const tbody = document.querySelector("#ahp-table tbody");
    tbody.innerHTML = "";

    const labels = ["Speed", "Reliability", "Price", "CS", "Coverage"];

    for (let i = 0; i < nCriteria; i++) {
        const tr = document.createElement("tr");
        let rowHtml = `<td><strong>${labels[i]}</strong></td>`;
        for (let j = 0; j < nCriteria; j++) {
            const val = ahpMatrix[i][j];
            if (i === j) {
                rowHtml += `<td><input type="number" value="1" readonly class="readonly-input"></td>`;
            } else {
                rowHtml += `
                <td>
                  <input type="number" step="0.01" min="0.11" max="9"
                         value="${val}"
                         data-i="${i}" data-j="${j}">
                </td>`;
            }
        }
        tr.innerHTML = rowHtml;
        tbody.appendChild(tr);
    }

    tbody.querySelectorAll("input:not(.readonly-input)").forEach((input) => {
        input.addEventListener("input", (e) => {
            const i = parseInt(e.target.dataset.i);
            const j = parseInt(e.target.dataset.j);
            let v = parseFloat(e.target.value);
            if (!isFinite(v) || v <= 0) { v = 1; }
            
            ahpMatrix[i][j] = v;
            if (i !== j) {
                ahpMatrix[j][i] = 1 / v;
                // Update tampilan sisi simetris
                const mirror = tbody.querySelector(`input[data-i="${j}"][data-j="${i}"]`);
                if (mirror) mirror.value = (1 / v).toFixed(4);
            }
        });
    });
}

function resetAhpMatrix() {
    ahpMatrix = [
        [1, 2, 0.5, 4, 3],
        [0.5, 1, 0.3333, 3, 2],
        [2, 3, 1, 5, 4],
        [0.25, 0.3333, 0.2, 1, 0.5],
        [0.3333, 0.5, 0.25, 2, 1]
    ];
    renderAhpTable();
    document.getElementById("ahp-result").innerHTML = "";
}

// ===================== LOGIKA PERHITUNGAN AHP (STRICT) =====================
function computeAhp() {
    const n = nCriteria;
    
    // 1. Column Sum
    const colSum = Array(n).fill(0);
    for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
            colSum[j] += ahpMatrix[i][j];
        }
    }

    // 2. Normalize
    const normalizedMatrix = [];
    for (let i = 0; i < n; i++) {
        normalizedMatrix[i] = [];
        for (let j = 0; j < n; j++) {
            normalizedMatrix[i][j] = ahpMatrix[i][j] / colSum[j];
        }
    }

    // 3. Row Totals
    const rowTotals = Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            rowTotals[i] += normalizedMatrix[i][j];
        }
    }

    // 4. Weights
    const weights = Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        weights[i] = rowTotals[i] / n;
    }

    // 5. Consistency
    const lambdaVec = Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let j = 0; j < n; j++) {
            sum += ahpMatrix[i][j] * weights[j];
        }
        lambdaVec[i] = sum / weights[i];
    }
    const lambdaMax = lambdaVec.reduce((a,b)=>a+b,0) / n;
    const CI = (lambdaMax - n) / (n - 1);
    const RI = {1:0, 2:0, 3:0.58, 4:0.9, 5:1.12}[n] || 1.12;
    const CR = CI / RI;

    // Update Global Weights
    sawWeights = [...weights];
    renderCriteriaTable();

    // Show Result
    let isConsistent = CR <= 0.1;
    let statusClass = isConsistent ? 'status-ok' : 'status-fail';
    let statusText = isConsistent ? 'KONSISTEN' : 'TIDAK KONSISTEN';
    let statusIcon = isConsistent ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-exclamation-triangle"></i>';
    let msg = isConsistent 
        ? "Matriks perbandingan Anda valid. Bobot dapat digunakan untuk perhitungan SAW."
        : "Logika perbandingan Anda bertentangan (misal: A > B, B > C, tapi C > A). Mohon perbaiki input matriks.";

    let html = `
      <div class="consistency-card">
        <h4>${statusIcon} Hasil Uji Konsistensi</h4>
        
        <div class="consistency-grid">
            <div class="c-item">
                <span class="c-label">Lambda Max (λ max)</span>
                <span class="c-value">${lambdaMax.toFixed(5)}</span>
            </div>
            <div class="c-item">
                <span class="c-label">Consistency Index (CI)</span>
                <span class="c-value">${CI.toFixed(5)}</span>
            </div>
            <div class="c-item">
                <span class="c-label">Random Index (RI)</span>
                <span class="c-value">${RI}</span>
            </div>
            <div class="c-item highlight">
                <span class="c-label">Consistency Ratio (CR)</span>
                <span class="c-value">${CR.toFixed(5)}</span>
            </div>
        </div>

        <div class="status-box ${statusClass}">
            <strong>Status: ${statusText} (CR ${CR <= 0.1 ? '≤' : '>'} 0.1)</strong>
            <p>${msg}</p>
        </div>
      </div>
    `;
    
    document.getElementById("ahp-result").innerHTML = html;

    if (!isConsistent) {
        alert("PERINGATAN: Matriks Tidak Konsisten (CR > 0.1). Sebaiknya tinjau ulang perbandingan Anda.");
    } else {
        alert("Bobot AHP Konsisten! Lanjutkan ke tab 'Hasil Rekomendasi'.");
    }
}

function renderCriteriaTable() {
    const tbody = document.querySelector("#criteria-table tbody");
    tbody.innerHTML = "";
    for (let i = 0; i < criteriaMeta.length; i++) {
        const c = criteriaMeta[i];
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${c.code}</td>
            <td>${c.name}</td>
            <td><span class="badge ${c.type === "benefit" ? "badge-benefit" : "badge-cost"}">${c.type}</span></td>
            <td><strong>${sawWeights[i].toFixed(4)}</strong></td>
        `;
        tbody.appendChild(tr);
    }
}

// ===================== PROVIDER DATA (CRUD) =====================
function initProviderTable() {
    const tbody = document.querySelector("#provider-table tbody");
    tbody.innerHTML = ""; // Bersihkan dulu
    
    initialProviders.forEach((p, index) => {
       createProviderRow(p, index); 
    });
}

function createProviderRow(data, index) {
    const tbody = document.querySelector("#provider-table tbody");
    const tr = document.createElement("tr");
    
    // Hitung nomor urut (jika index tidak diberikan, ambil dari panjang row)
    const rowNum = index !== undefined ? index + 1 : tbody.rows.length + 1;

    tr.innerHTML = `
        <td class="cell-no">${rowNum}</td>
        <td><input class="input-name" type="text" value="${data.name}"></td>
        <td><input class="input-speed" type="number" value="${data.speed}"></td>
        <td><input class="input-rel"   type="number" value="${data.reliability}"></td>
        <td><input class="input-price" type="number" value="${data.price}"></td>
        <td><input class="input-cs"    type="number" min="1" max="5" value="${data.cs}"></td>
        <td><input class="input-cov"   type="number" value="${data.coverage}"></td>
        <td><button class="btn btn-danger btn-sm" onclick="removeRow(this)"><i class="fas fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
}

// Helper untuk hapus row dan re-numbering
function removeRow(btn) {
    const row = btn.closest('tr');
    row.remove();
    // Re-numbering
    const rows = document.querySelectorAll("#provider-table tbody tr");
    rows.forEach((tr, i) => {
        tr.querySelector(".cell-no").innerText = i + 1;
    });
}

function addProviderRow() {
    createProviderRow({
        name: "New Provider", speed: 0, reliability: 0, price: 0, cs: 1, coverage: 0
    });
}

function getProvidersFromTable() {
    const rows = document.querySelectorAll("#provider-table tbody tr");
    const providers = [];
    rows.forEach((row) => {
        const name = row.querySelector(".input-name").value.trim();
        const speed = parseFloat(row.querySelector(".input-speed").value);
        const rel   = parseFloat(row.querySelector(".input-rel").value);
        const price = parseFloat(row.querySelector(".input-price").value);
        const cs    = parseFloat(row.querySelector(".input-cs").value);
        const cov   = parseFloat(row.querySelector(".input-cov").value);
        
        if (!name || [speed, rel, price, cs, cov].some(v => isNaN(v))) return;
        
        providers.push({ name, speed, reliability: rel, price, cs, coverage: cov });
    });
    return providers;
}

// ===================== SAW LOGIC & VISUALIZATION =====================
function runSaw() {
    const providers = getProvidersFromTable();
    if (providers.length === 0) {
        alert("Data provider kosong!");
        return;
    }

    const [w1, w2, w3, w4, w5] = sawWeights;

    // Min Max
    const maxSpeed = Math.max(...providers.map(p => p.speed));
    const maxRel   = Math.max(...providers.map(p => p.reliability));
    const maxCS    = Math.max(...providers.map(p => p.cs));
    const maxCov   = Math.max(...providers.map(p => p.coverage));
    const minPrice = Math.min(...providers.map(p => p.price));

    // Normalisasi & Preferensi
    const results = providers.map(p => {
        const rSpeed = p.speed / maxSpeed;
        const rRel   = p.reliability / maxRel;
        const rPrice = minPrice / p.price; // Cost criteria
        const rCS    = p.cs / maxCS;
        const rCov   = p.coverage / maxCov;
        
        const score  = (w1*rSpeed) + (w2*rRel) + (w3*rPrice) + (w4*rCS) + (w5*rCov);
        return { ...p, score };
    });

    // Sorting Descending
    results.sort((a,b) => b.score - a.score);

    renderTop3Visual(results.slice(0, 3));
    renderSawTable(results);
    
    // Tampilkan container
    document.getElementById("top3-container").style.display = "flex";
    document.getElementById("saw-results").style.display = "block";
}

function renderTop3Visual(top3) {
    const container = document.getElementById("top3-container");
    container.innerHTML = "";

    // Kita render urutan: Rank 2, Rank 1, Rank 3 agar podium terlihat benar (2-1-3)
    const orderIndices = [1, 0, 2]; // Index dari array top3
    
    orderIndices.forEach(idx => {
        if(top3[idx]) {
            const p = top3[idx];
            const rank = idx + 1;
            const card = document.createElement("div");
            card.className = `podium-card rank-${rank}`;
            
            card.innerHTML = `
                <div class="trophy-icon"><i class="fas fa-trophy"></i></div>
                <div class="badge ${rank === 1 ? 'badge-benefit' : 'badge-secondary'}" style="margin-bottom:5px;">Rank #${rank}</div>
                <div class="p-name">${p.name}</div>
                <div class="p-score">${p.score.toFixed(4)}</div>
                <div class="p-details">
                   Speed: ${p.speed} Mbps<br>
                   Price: Rp ${p.price.toLocaleString()}
                </div>
            `;
            container.appendChild(card);
        }
    });
}

function renderSawTable(results) {
    const container = document.getElementById("saw-results");
    let html = `
      <h3>Detail Perankingan Lengkap (${results.length} Provider)</h3>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Provider</th>
              <th>Nilai Akhir (V)</th>
              <th>Speed</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
    `;
    results.forEach((r, idx) => {
        html += `
          <tr>
            <td>${idx + 1}</td>
            <td style="font-weight:bold;">${r.name}</td>
            <td style="color:var(--primary); font-weight:bold;">${r.score.toFixed(5)}</td>
            <td>${r.speed} Mbps</td>
            <td>Rp ${r.price.toLocaleString()}</td>
          </tr>
        `;
    });
    html += "</tbody></table></div>";
    container.innerHTML = html;
}

// ===================== SMART ASSISTANT =====================
function applySmartProfile() {
    const activity = document.getElementById('smartActivity').value;
    const users = document.getElementById('smartUsers').value;

    // Reset netral diagonal
    for(let i=0; i<nCriteria; i++) {
        for(let j=0; j<nCriteria; j++) {
            if(i !== j) ahpMatrix[i][j] = 1;
        }
    }

    // Logic Profile (Sama seperti request)
    // 0=Speed, 1=Rel, 2=Price, 3=CS, 4=Cov
    if (activity === 'gamer') {
        ahpMatrix[1][0] = 3; ahpMatrix[1][2] = 7; ahpMatrix[0][2] = 5;
        ahpMatrix[1][3] = 5; ahpMatrix[1][4] = 5;
    } else if (activity === 'streamer') {
        ahpMatrix[0][1] = 3; ahpMatrix[0][2] = 6; ahpMatrix[0][3] = 5; ahpMatrix[0][4] = 4;
    } else if (activity === 'budget') {
        ahpMatrix[2][0] = 7; ahpMatrix[2][1] = 6; ahpMatrix[2][3] = 5; ahpMatrix[2][4] = 5;
    } else if (activity === 'general') {
        ahpMatrix[0][2] = 2; ahpMatrix[1][2] = 2; ahpMatrix[0][3] = 3; ahpMatrix[1][3] = 3;
    }

    if (users === 'large') {
        if (ahpMatrix[0][2] < 3) ahpMatrix[0][2] = Math.min(ahpMatrix[0][2] + 1, 5);
        ahpMatrix[4][3] = 3; 
    }

    // Reciprocal
    for(let i=0; i<nCriteria; i++) {
        for(let j=0; j<nCriteria; j++) {
            if(i !== j && ahpMatrix[i][j] !== 1) {
                ahpMatrix[j][i] = 1 / ahpMatrix[i][j];
            }
        }
    }

    renderAhpTable();
    computeAhp();
    alert("Profil Smart Assistant diterapkan! Bobot AHP telah diperbarui.");
}

// ===================== STARTUP =====================
document.addEventListener('DOMContentLoaded', () => {
    initProviderTable();
    renderAhpTable();
    renderCriteriaTable();
    showSection('dashboard'); // Start at dashboard
});