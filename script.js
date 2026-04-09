// 이미지 생성 함수 (핵심)
function createImages(containerId, prefix, count) {
  const container = document.getElementById(containerId);

  if (!container) return;

  let html = "";

  for (let i = 1; i <= count; i++) {
    let num = i < 10 ? "0" + i : i;

    html += `
      <div class="card">
        <img src="img/${prefix}${num}.jpg">
      </div>
    `;
  }

  container.innerHTML = html;
}

// Photoshop
createImages("graphic", "graphic", 20);
createImages("photoshop", "photoshop", 20);

// Illustrator
createImages("illust", "illust", 10);

// InDesign
createImages("indesign", "indesign", 8);

// Reports
createImages("reports", "reports", 4);

// 자격증
const certs = [
 ["ITQ INTERNET", "한국생산성본부", "2025.05"],
  ["ITQ POWERPOINT", "한국산업인력공단", "2025.07"],
  ["ITQ HWP", "한국산업인력공단", "2026.09"],
  ["ITQ EXCEL", "한국생산성본부", "2025.11"],
  ["ITQ OA Master", "한국생산성본부", "2025.11"],
  ["GTQ GRAPHIC 1급", "한국생산성본부", "2025.06"],
  ["GTQ Illustration 2급", "한국생산성본부", "2025.07"],
  ["GTQ Indesign 2급", "한국생산성본부", "2025.10"],
  ["GTQ Illustration 1급", "한국생산성본부", "2025.12"],
  ["GTQ Graphic Master", "한국생산성본부", "2025.12"],
  ["컴퓨터그래픽스", "산업인력공단", "2025.12"],
  ["2종보통운전면허", "경찰청(운전면허시험관리단)", "2026.01"]
];

const certBox = document.getElementById("cert");

if (certBox) {
  let html = "";

  certs.forEach(c => {
    html += `
      <div class="cert">
        <h3>${c[0]}</h3>
        <p>${c[1]}</p>
        <span>${c[2]}</span>
      </div>
    `;
  });

  certBox.innerHTML = html;
}

// 🔥 진행바
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / height) * 100;

  const bar = document.getElementById("progress-bar");
  if (bar) bar.style.width = progress + "%";
});