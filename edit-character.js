const params = new URLSearchParams(window.location.search);
const characterId = Number(params.get("id"));
const character = characters.find(c => c.id === characterId);
const selectedWorks = works.filter(work => character.workIds.includes(work.id));
const worksContainer = document.getElementById("workCheckboxArea");


document.getElementById("characterName").value = character.name;
document.getElementById("characterStatus").value = character.status;
document.getElementById("characterDescription").value = character.description || "";

let currentCategory = "Avengers";

function renderWorks() {

    worksContainer.innerHTML = "";

    const filteredWorks = works.filter(
        work => work.category === currentCategory
    );

    filteredWorks.forEach(work => {

    const isChecked = selectedWorks.some(
        w => w.id === work.id
    );

    worksContainer.innerHTML += `
        <label>
            <input
                type="checkbox"
                value="${work.id}"
                ${isChecked ? "checked" : ""}
            >
            ${work.title}
        </label>
    `;

});

    const checkboxes =
        worksContainer.querySelectorAll(
            'input[type="checkbox"]'
        );

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener("change", function() {

            const workId = Number(this.value);

            if(this.checked){

                const work = works.find(w => w.id === Number(this.value));

                selectedWorks.push(work);
                renderSelectedWorks();

            }else{

                const workId = Number(this.value);

                const index = selectedWorks.findIndex(w => w.id === workId);

                if(index !== -1){
                    selectedWorks.splice(index, 1);
                }

                renderSelectedWorks();
            }

        });

});

}

const selectedWorksGrid =
    document.getElementById("selectedWorks");

function renderSelectedWorks() {

    selectedWorksGrid.innerHTML = "";

    selectedWorks.forEach(work => {

        selectedWorksGrid.innerHTML += `
            <div class="block selected-work-card">
                <div class="ttl">${work.title}</div>
                <div class="year">${work.year}</div>
            </div>
        `;

    });

}

renderWorks();
renderSelectedWorks();

const categoryTabs =
    document.querySelectorAll(".category-tab");

categoryTabs.forEach(tab => {

    tab.addEventListener("click", function(event){

        event.preventDefault();

        categoryTabs.forEach(t => {
            t.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory =
            this.dataset.category;

        renderWorks();

    });

});

const addCharacterBtn =
    document.getElementById("editCharacterBtn");

addCharacterBtn.addEventListener("click", function(){

    console.log("ボタン押された");

    const name =
        document.getElementById("characterName").value;

    const status =
        document.getElementById("characterStatus").value;
    
    const description = document.getElementById("characterDescription").value;

    console.log(status); 

    const workIds =
        selectedWorks.map(work => work.id);

    console.log(workIds);

    if(name.trim() === ""){

        alert("キャラクター名を入力してください");
        return;

    }

    if(workIds.length === 0){

        alert("登場作品を選択してください");
        return;

    }

   character.name = name;
   character.status = status;
   character.description = description;
   character.workIds = workIds;

    saveCharacters();

    location.href = `character-detail.html?id=${character.id}`;

});

