const saveBtn = document.getElementById("saveBtn");
const posts = document.getElementById("posts");

saveBtn.addEventListener("click", () => {

    const place = document.getElementById("place").value;
    const fish = document.getElementById("fish").value;
    const weight = document.getElementById("weight").value;
    const note = document.getElementById("note").value;
    const photo = document.getElementById("photo").files[0];

    if (!photo) {
        alert("Выберите фотографию!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${event.target.result}">

            <div class="card-content">
                <h3>📍 ${place}</h3>
                <p><strong>🐟 Рыба:</strong> ${fish}</p>
                <p><strong>⚖️ Вес:</strong> ${weight} кг</p>
                <p>${note}</p>
            </div>
        `;

        posts.appendChild(card);
    };

    reader.readAsDataURL(photo);
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}