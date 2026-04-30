const tops = [
  { name: "Top 1", src: "assets/tops/top-1.png" },
  { name: "Top 2", src: "assets/tops/top-2.png" },
  { name: "Top 3", src: "assets/tops/top-3.png" },
];

const bottoms = [
  { name: "Bottom 1", src: "assets/bottoms/bottom-1.png" },
  { name: "Bottom 2", src: "assets/bottoms/bottom-2.png" },
  { name: "Bottom 3", src: "assets/bottoms/bottom-3.png" },
];

const STORAGE_KEY = "savedOutfitsV1";

let topIndex = 0;
let bottomIndex = 0;

const topImage = document.getElementById("topImage");
const bottomImage = document.getElementById("bottomImage");
const topName = document.getElementById("topName");
const bottomName = document.getElementById("bottomName");
const savedList = document.getElementById("savedList");

const stepIndex = (index, step, length) => (index + step + length) % length;

function render() {
  const top = tops[topIndex];
  const bottom = bottoms[bottomIndex];

  topImage.src = top.src;
  topImage.alt = top.name;
  topName.textContent = top.name;

  bottomImage.src = bottom.src;
  bottomImage.alt = bottom.name;
  bottomName.textContent = bottom.name;
}

function getSavedOutfits() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function setSavedOutfits(outfits) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(outfits));
}

function renderSavedOutfits() {
  const outfits = getSavedOutfits();
  savedList.innerHTML = "";

  if (!outfits.length) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No saved outfits yet.";
    savedList.appendChild(emptyItem);
    return;
  }

  outfits.forEach((outfit, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${outfit.top.name} + ${outfit.bottom.name}`;
    savedList.appendChild(item);
  });
}

function saveCurrentOutfit() {
  const outfits = getSavedOutfits();
  outfits.push({
    top: tops[topIndex],
    bottom: bottoms[bottomIndex],
    savedAt: new Date().toISOString(),
  });
  setSavedOutfits(outfits);
  renderSavedOutfits();
}

document.getElementById("topPrev").addEventListener("click", () => {
  topIndex = stepIndex(topIndex, -1, tops.length);
  render();
});

document.getElementById("topNext").addEventListener("click", () => {
  topIndex = stepIndex(topIndex, 1, tops.length);
  render();
});

document.getElementById("bottomPrev").addEventListener("click", () => {
  bottomIndex = stepIndex(bottomIndex, -1, bottoms.length);
  render();
});

document.getElementById("bottomNext").addEventListener("click", () => {
  bottomIndex = stepIndex(bottomIndex, 1, bottoms.length);
  render();
});

document.getElementById("saveOutfit").addEventListener("click", saveCurrentOutfit);

document.getElementById("clearOutfits").addEventListener("click", () => {
  setSavedOutfits([]);
  renderSavedOutfits();
});

render();
renderSavedOutfits();
