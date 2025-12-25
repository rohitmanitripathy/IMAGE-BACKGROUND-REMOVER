const API_URL = "https://api.remove.bg/v1.0/removebg";
const API_KEY = "MKcutZL9EBkjFmhEEtjkggqP";

const fileInput = document.getElementById("fileInput");
const bgLayer = document.getElementById("bg-layer");
const resultImg = document.getElementById("result-img");
const origOverlay = document.getElementById("orig-overlay");
const compareBtn = document.getElementById("compareBtn");

let currentFile = null;

function showCard(id) {
    document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

fileInput.addEventListener("change", () => {
    currentFile = fileInput.files[0];
    if (!currentFile) return;

    const reader = new FileReader();
    reader.onload = e => {
        origOverlay.src = e.target.result;
        processImage();
    };
    reader.readAsDataURL(currentFile);
});

async function processImage() {
    const formData = new FormData();
    formData.append("image_file", currentFile);

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "X-Api-Key": API_KEY },
            body: formData
        });

        if (!res.ok) throw new Error("API Error");

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);

        resultImg.src = url;
        document.getElementById("downloadHref").href = url;

        addToHistory(url);
        showCard("downloadCard");

    } catch (err) {
        alert(err.message);
    }
}

function updateBG(color) {
    bgLayer.style.background = color === "transparent" ? "transparent" : color;
}

compareBtn.onmousedown = () => origOverlay.style.opacity = "1";
compareBtn.onmouseup = () => origOverlay.style.opacity = "0";
compareBtn.ontouchstart = () => origOverlay.style.opacity = "1";
compareBtn.ontouchend = () => origOverlay.style.opacity = "0";

function addToHistory(url) {
    document.getElementById("emptyMsg").style.display = "none";

    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `<img src="${url}"><div><p>Edit</p></div>`;

    div.onclick = () => {
        resultImg.src = url;
        document.getElementById("downloadHref").href = url;
        showCard("downloadCard");
    };

    document.getElementById("historyList").prepend(div);
}
