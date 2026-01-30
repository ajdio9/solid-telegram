// ===== 图片点击放大 Lightbox 功能 =====

// 获取元素
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("lightbox-close");

// 获取页面所有图片
const images = document.querySelectorAll("img");

// 点击图片 → 打开放大
images.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.classList.remove("hidden");
    lightboxImg.src = img.src;
  });
});

// 点击关闭按钮 → 关闭
closeBtn.addEventListener("click", () => {
  lightbox.classList.add("hidden");
});

// 点击背景 → 关闭
lightbox.addEventListener("click", (e) => {
  if (e.target.classList.contains("lightbox-backdrop")) {
    lightbox.classList.add("hidden");
  }
});

// 按 ESC 键 → 关闭
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    lightbox.classList.add("hidden");
  }
});

