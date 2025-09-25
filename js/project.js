// / =============================
// 4. تأثير تمرير (Scroll) + مؤقت عداد (Countdown)
// =============================

// تأثير تمرير
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.backgroundColor = "#333";
    header.style.transition = "0.5s";
  } else {
    header.style.backgroundColor = "#000dff";
  }
});

