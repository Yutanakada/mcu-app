function saveCharacters(){
    localStorage.setItem("characters", JSON.stringify(characters));
}
function saveWorks(){
    localStorage.setItem("works", JSON.stringify(works));
}

const defaultWorks = [
    {
        id: 1,
        title: "Iron Man",  /* 項目ごとに","(カンマ)必須*/
        year: 2008,
        category: "Individuals",
        summary:"MCU最初の作品"
    },

    {
        id: 2,
        title: "The Incredible Hulk",
        year: 2008,
        category: "Individuals",
        summary:"ハルク誕生の物語"
    },

    {
        id: 3,
        title: "Thor",
        year: 2011,
        category: "Individuals",
        summary:"ソー登場単独作品"
    },

    {
        id: 4,
        title: "Captain America: The First Avenger",
        year: 2011,
        category: "Individuals",
        summary:"キャプテンアメリカ誕生物語"
    },

    {
        id: 5,
        title: "The Avengers",
        year: 2012,
        category: "Avengers",
        summary:"初アベンジャーズ作品"
    },

    {
        id: 6,
        title: "Avengers: Age of Ultron",
        year: 2015,
        category: "Avengers",
        summary:"アベンジャーズvsウルトロン"
    },

    {
        id: 7,
        title: "Avengers: Infinity War",
        year: 2018,
        category: "Avengers",
        summary:"アベンジャーズvsサノス"
    },

    {
        id: 8,
        title: "Avengers: Endgame",
        year: 2019,
        category: "Avengers",
        summary:"インフィニティサーガ終結"
    },

    {
        id: 9,
        title: "Loki",
        year: 2021,
        category: "Individuals",
        summary:"ロキ単独ドラマ作品"
    },

    {
        id: 10,
        title: "Daredevil",
        year: 2015,
        category: "Defenders",
        summary:"デアデビル"
    },

    {
        id: 11,
        title: "Deadpool",
        year: 2016,
        category: "X-Men",
        summary:"デッドプール単独初作品"
    }
];

const defaultCharacters = [
    {
        id: 1,
        name: "Loki",
        status: "alive",
        workIds: [9]
    },

    {
        id: 2,
        name: "Sylvie",
        status: "unknown",
        workIds: [9]
    },

    {
        id: 3,
        name: "Mobius",
        status: "alive",
        workIds: [9]
    }
];

let works =
    JSON.parse(localStorage.getItem("works"))
    || defaultWorks;

let characters =
    JSON.parse(localStorage.getItem("characters"))
    || defaultCharacters;


