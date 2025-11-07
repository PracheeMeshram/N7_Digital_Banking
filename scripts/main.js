
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  let isOpen = false;

  menuBtn.addEventListener("click", () => {
    isOpen = !isOpen;

    // Toggle menu visibility
    if (isOpen) {
      mobileMenu.classList.remove("hidden");
      setTimeout(() => {
        mobileMenu.classList.remove("scale-y-0");
      }, 10);
    } else {
      mobileMenu.classList.add("scale-y-0");
      setTimeout(() => {
        mobileMenu.classList.add("hidden");
      }, 300);
    }

    // Animate hamburger to X
    const bars = menuBtn.querySelectorAll("span");
    if (isOpen) {
      bars[0].style.transform = "rotate(45deg) translateY(7px)";
      bars[1].style.opacity = "0";
      bars[2].style.transform = "rotate(-45deg) translateY(-7px)";
    } else {
      bars.forEach((bar) => {
        bar.style.transform = "";
        bar.style.opacity = "1";
      });
    }
  });

