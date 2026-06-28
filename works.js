const params = new URLSearchParams(window.location.search);

const category = params.get("category");

const workForm = document.getElementById("workForm");
const pageTitle = document.getElementById("pageTitle");
const worksGrid = document.getElementById("worksGrid");


if(workForm){
    workForm.style.display = "none";
}

if (category) {

    workForm.style.display = "none";

    pageTitle.textContent = category;

} else {

    pageTitle.textContent = "作品一覧";

}

if (category) {

    displayWorks = works.filter(work =>
        work.category === category
    );

}

if (worksGrid){
    displayWorks.forEach(work => {

        worksGrid.innerHTML += `
            <a href="detail.html?id=${work.id}" class="block work-card">
                <div class="ttl">${work.title}</div>
                <div class="year">${work.year}</div>
            </a>
        `;

    });
}

console.log("進行度確認用B");

const links = document.querySelectorAll(".header-link");

links.forEach(link => {

    const url = new URL(link.href);

    const linkCategory = url.searchParams.get("category");

    if (linkCategory === category) {
        link.classList.add("active");
    }

});