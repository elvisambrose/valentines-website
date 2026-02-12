document.addEventListener("DOMContentLoaded", () => {
    const body = document.querySelector("body");
  
    for (let i = 0; i < 10; i++) {
      let heart = document.createElement("div");
      heart.innerText = "❤️";
      heart.classList.add("hearts");
  
      heart.style.position = "absolute";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.top = Math.random() * 100 + "vh";
  
      heart.style.animationDuration = (3 + Math.random() * 5) + "s";
  
      body.appendChild(heart);
    }
  });
  