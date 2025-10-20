const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".art-card img").forEach((img) => {
  img.addEventListener("click", () => {
    modal.style.display = "flex"; // use flex to center perfectly
    modalImg.src = img.src;
    captionText.innerHTML = img.nextElementSibling?.nextElementSibling?.innerText || "";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});
