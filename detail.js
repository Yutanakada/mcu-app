const params = new URLSearchParams(window.location.search);
const workID = Number(params.get("id"));
const work = works.find(work => work.id === workID);

const characterGrid = document.getElementById("characterGrid");

const characters = JSON.parse(localStorage.getItem("characters")) || [];

const workId = Number(new URLSearchParams(location.search).get("id"));

const filteredCharacters =
    characters.filter(c => c.workId === workId);

    filteredCharacters.forEach(c => {

    characterGrid.innerHTML += `
        <div class="block">
            <div class="ttl">${c.name}</div>
        </div>
    `;

});

const organizationsContainer =
    document.getElementById("organizationGrid");

organizations
    .filter(o => o.workIds.includes(workId))
    .forEach(o => {
        organizationsContainer.innerHTML += `
            <a href="organization-detail.html?id=${o.id}" class="block">
                ${o.name}
            </a>
        `;
    });

const workCharacters =
    characters.filter(character =>
        character.workIds.includes(workId)
    );

workCharacters.forEach(character => {

    let statusClass = "";

    if (character.status === "dead") {
        statusClass = "dead-card";
    }

    if (character.status === "unknown") {
        statusClass = "unknown-card";
    }

    characterGrid.innerHTML += `
        <a href="#" class="block work-card ${statusClass}">
            <div class="ttl">
                ${character.name}
            </div>
        </a>
    `;

});

if (work) {
    document.getElementById("workTitle").textContent = work.title;
    document.getElementById("workYear").textContent = work.year;
    document.getElementById("workCategory").textContent = work.category;
    document.getElementById("workSummary").textContent = work.summary;
}else {
    document.getElementById("workTitle").textContent = "作品が見つかりません";
}

characters.workIds.includes(workId)