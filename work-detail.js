
const params = new URLSearchParams(window.location.search);
const workId = Number(params.get("id"));

// =====================
// データ取得
// =====================
const work = works.find(w => w.id === workId);

const characters =
    JSON.parse(localStorage.getItem("characters")) || [];

const organizations =
    JSON.parse(localStorage.getItem("organizations")) || [];

const locations =
    JSON.parse(localStorage.getItem("locations")) || [];

// =====================
// DOM取得
// =====================
const characterGrid = document.getElementById("characterGrid");
const organizationGrid = document.getElementById("organizationGrid");
const locationGrid = document.getElementById("locationGrid");

// =====================
// 作品基本情報
// =====================
if (work) {
    document.getElementById("workTitle").textContent = work.title;
    document.getElementById("workYear").textContent = work.year;
    document.getElementById("workCategory").textContent = work.category;
    document.getElementById("workSummary").textContent =
        work.summary || "概要は登録されていません";
} else {
    document.getElementById("workTitle").textContent = "作品が見つかりません";
}

// =====================
// キャラクター表示
// =====================
characters
    .filter(c => c.workIds.includes(workId))
    .forEach(c => {

        let statusClass = "";

        if (c.status === "dead") {
            statusClass = "dead-card";
        }

        if (c.status === "unknown") {
            statusClass = "unknown-card";
        }

        characterGrid.innerHTML += `
            <a href="character-detail.html?id=${c.id}" class="block work-card ${statusClass}">
                <div class="ttl">${c.name}</div>
            </a>
        `;
    });

// =====================
// 組織表示
// =====================
organizations
    .filter(o => o.workIds.includes(workId))
    .forEach(o => {

        organizationGrid.innerHTML += `
            <a href="organization-detail.html?id=${o.id}" class="block work-card">
                <div class="ttl">${o.name}</div>
            </a>
        `;
    });

// =====================
// ロケーション表示
// =====================
locations
    .filter(l => l.workIds.includes(workId))
    .forEach(l => {

        locationGrid.innerHTML += `
            <a href="location-detail.html?id=${l.id}" class="block work-card">
                <div class="ttl">${l.name}</div>
            </a>
        `;
    });
