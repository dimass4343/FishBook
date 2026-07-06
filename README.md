<!DOCTYPE html>
<html lang="ru">
<head><link rel="manifest" href="manifest.json">
<meta charset="UTF-8">
<title>Fish Book</title>

<style>
body {
  font-family: Arial;
  background: #0f172a;
  color: white;
  margin: 0;
  padding: 0;
}

.container {
  max-width: 500px;
  margin: auto;
  padding: 20px;
}

h1 {
  text-align: center;
}

input, textarea, button {
  width: 100%;
  padding: 10px;
  margin-top: 8px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
}

input, textarea {
  background: #1e293b;
  color: white;
}

button {
  background: #22c55e;
  color: black;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background: #16a34a;
}

.card {
  background: #1e293b;
  padding: 10px;
  margin-top: 10px;
  border-radius: 10px;
}

img {
  width: 100%;
  border-radius: 8px;
  margin-top: 8px;
}
</style>
</head>

<body>

<div class="container">
  <h1>🐟 Fish Book</h1>

  <input id="fish" placeholder="Рыба">
  <input id="weight" placeholder="Вес (кг)">
  <input id="bait" placeholder="Приманка">
  
  <textarea id="note" placeholder="Заметка (где поймал, условия и т.д.)"></textarea>

  <input type="file" id="photo" accept="image/*">

  <button onclick="addCatch()">Сохранить улов</button>

  <div id="list"></div>
</div>

<script>
let catches = JSON.parse(localStorage.getItem("catches")) || [];

function saveData() {
  localStorage.setItem("catches", JSON.stringify(catches));
}

function render() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  catches.forEach((c, index) => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <b>🐟 ${c.fish}</b>

      ⚖️ ${c.weight} кг

      🎣 ${c.bait}

      📝 ${c.note || ""}

      ${c.photo ? `<img src="${c.photo}">` : ""}
      
<button onclick="deleteCatch(${index})">Удалить</button>
    `;

    list.appendChild(div);
  });
}

function addCatch() {
  let fish = document.getElementById("fish").value;
  let weight = document.getElementById("weight").value;
  let bait = document.getElementById("bait").value;
  let note = document.getElementById("note").value;
  let photoInput = document.getElementById("photo");

  if (!fish || !weight || !bait) return;

  let file = photoInput.files[0];

  if (file) {
    let reader = new FileReader();

    reader.onload = function(e) {
      saveCatch(fish, weight, bait, note, e.target.result);
    };

    reader.readAsDataURL(file);
  } else {
    saveCatch(fish, weight, bait, note, null);
  }
}

function saveCatch(fish, weight, bait, note, photo) {
  catches.push({ fish, weight, bait, note, photo });

  saveData();
  render();

  document.getElementById("fish").value = "";
  document.getElementById("weight").value = "";
  document.getElementById("bait").value = "";
  document.getElementById("note").value = "";
  document.getElementById("photo").value = "";
}

function deleteCatch(index) {
  catches.splice(index, 1);
  saveData();
  render();
}

render();
</script>render();

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js")
        .then(() => console.log("Service Worker зарегистрирован"))
        .catch(err => console.log(err));
}

</body>
</html>
