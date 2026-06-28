const container = document.getElementById("charactersContainer");

characters.forEach(character => {
    
    let statusText = "";

    if(character.status === "alive"){
        statusText = "生存";
    }
    else if(character.status === "dead"){
        statusText = "死亡";
    }
    else{
        statusText = "不明";
    }
    
    const cardClass = `${character.status}-card`;
    
    container.innerHTML += `

    <a href="character-detail.html?id=${character.id}" class="block ${cardClass}">

    <div class="ttl"> ${character.name} </div>
    <div> ${statusText} </div>

    </a>

    `;
});

