/* Private Lesson: Book Now opens the single / 5-pack choice */
(function () {
  var modal = document.getElementById("private-modal");
  var opener = null;
  function openModal(e) {
    opener = e.currentTarget;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".choice").focus();
  }
  function closeModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  document.querySelectorAll("[data-private-book]").forEach(function (b) { b.addEventListener("click", openModal); });
  modal.querySelectorAll("[data-p-close]").forEach(function (x) { x.addEventListener("click", closeModal); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
})();
