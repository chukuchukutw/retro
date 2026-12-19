    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const closeBtn = document.getElementById("closeModal");

    // 幫所有具備 gallery-img 的圖片加上點擊事件
    document.querySelectorAll(".gallery-img").forEach(img => {
      img.addEventListener("click", function() {
        modal.classList.add("active");
        modalImg.src = this.src; // 將點擊的圖片網址塞入放大視窗
      });
    });

    // 點擊右上角「×」關閉
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });

    // 點擊黑色背景區域關閉（點到圖片本身不會關閉）
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });

    // 按鍵盤 ESC 鍵關閉
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        modal.classList.remove("active");
      }
    });