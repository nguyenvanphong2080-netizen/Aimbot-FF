let keyInput = document.getElementById("keyInput");
let checkBtn = document.getElementById("checkBtn");
let loadingBox = document.getElementById("loadingBox");
let controls = document.getElementById("controls-section");

checkBtn.onclick = () => {
  if (keyInput.value === "1123") {
    loadingBox.style.display = "block";
    let bar = document.querySelector(".bar");
    let w = 0;
    let run = setInterval(() => {
      w += 20;
      bar.style.width = w + "%";
      if (w >= 100) {
        clearInterval(run);
        document.getElementById("auth-section").style.display = "none";
        controls.style.display = "block";
      }
    }, 300);
  } else {
    alert("Sai key!");
  }
};

// dropdown
let ddToggle = document.getElementById("ddToggle");
let ddMenu = document.getElementById("ddMenu");
let ddArrow = document.getElementById("ddArrow");
ddToggle.onclick = () => {
  ddMenu.style.display = ddMenu.style.display === "block" ? "none" : "block";
  ddArrow.style.transform = ddArrow.style.transform === "rotate(180deg)" ? "rotate(0)" : "rotate(180deg)";
};

// sensitivity
let sens = document.getElementById("sens");
let sensVal = document.getElementById("sensVal");
sens.oninput = () => sensVal.textContent = sens.value;

// switch
let sw = document.getElementById("switch");
sw.onclick = () => sw.classList.toggle("on");

// log selected
let log = document.getElementById("log");
setInterval(() => {
  let selected = [...document.querySelectorAll(".opt:checked")].map(x=>x.value);
  log.textContent = "Đã chọn: " + selected.join(", ") + 
    "\nSENS: " + sens.value +
    "\nNORECOIL: " + (sw.classList.contains("on") ? "ON" : "OFF");
}, 400);