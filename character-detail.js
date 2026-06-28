const params = new URLSearchParams(window.location.search);

const characterId = Number(params.get("id"));

const character = characters.find(c => c.id === characterId);

console.log(character);

document.getElementById("characterName").textContent = `Name : ${character.name}`;
document.getElementById("characterStatus").textContent = `Status : ${character.status}`;
document.getElementById("characterDescription").textContent = `Description : ${character.description || "説明は登録されていません"}`;

const worksContainer = document.getElementById("characterWorks");

const editBtn = document.getElementById("editBtn");

if(editBtn) {
    editBtn.addEventListener("click", () => {
        location.href = `edit-character.html?id=${character.id}`;
    });
}

character.workIds.forEach(workId => {
    const work = works.find(w => w.id === workId);
    if(work){
        worksContainer.innerHTML +=`
            <a href="detail.html?id=${work.id}" class="block selected-work-card">

                <div class="ttl">
                    ${work.title}
                </div>

                <div class="year">
                    ${work.year}
                </div>

            </a>

        `;
    }
});