addWorkBtn.addEventListener("click", () => {

    const title =
        document.getElementById("title").value;

    const categoryValue =
        document.getElementById("category").value;

    const year =
        document.getElementById("year").value;

    if (!title.trim()) {
        alert("タイトルを入力してください");
        return;
    }

    works.push({
        id: Date.now(),
        title: title,
        category: categoryValue,
        year: Number(year),
    });

    saveWorks();

    location.reload();
});