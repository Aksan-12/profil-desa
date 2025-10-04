document.addEventListener("DOMContentLoaded", function () {
  // =======================================================
  // EFEK 1: Shadow & Glassmorphism pada Header saat scroll
  // =======================================================
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // ===============================================
  // EFEK 2: Efek Ketik (Typing Effect)
  // ===============================================
  const typed = new Typed(".typing-effect", {
    strings: [
      "Selamat Datang di Desa Sukamaju",
      "Desa Digital yang Kreatif",
      "Desa Mandiri dan Sejahtera",
    ],
    typeSpeed: 70, // Kecepatan mengetik
    backSpeed: 40, // Kecepatan menghapus
    loop: true, // Mengulang animasi
    startDelay: 500,
    backDelay: 1500,
    showCursor: true,
  });

  // ============================================================
  // EFEK 3: Animasi Fade-in untuk Konten saat Scroll
  // ============================================================
  const sections = document.querySelectorAll(".konten");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

  // ============================================================
  // EFEK 4: Animasi Angka Berjalan (Counter-Up)
  // ============================================================
  const counters = document.querySelectorAll(".counter");
  const statistikSection = document.getElementById("statistik");

  const runCounter = () => {
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const updateCount = () => {
        const increment = target / 200; // Kecepatan animasi
        count += increment;

        if (count < target) {
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      const [entry] = entries;
      if (!entry.isIntersecting) return;

      runCounter();
      observer.unobserve(statistikSection); // Hanya jalankan sekali
    },
    {
      threshold: 0.5,
    }
  );

  if (statistikSection) {
    counterObserver.observe(statistikSection);
  }

  // ========================================================
  // EFEK 5: Efek Tilt 3D pada Kartu
  // ========================================================
  VanillaTilt.init(document.querySelectorAll(".card"), {
    max: 15, // Kemiringan maksimum
    speed: 400, // Kecepatan transisi
    glare: true, // Efek kilau
    "max-glare": 0.5,
  });

  // ========================================================
  // EFEK 6: Efek Sorotan Magnetik pada Tombol dan Link
  // ========================================================
  const magneticElements = document.querySelectorAll(
    ".magnetic-btn, .magnetic-link"
  );
  const strength = 50; // Kekuatan tarikan magnet

  magneticElements.forEach((elem) => {
    let bbox = elem.getBoundingClientRect();

    elem.addEventListener("mouseenter", () => {
      bbox = elem.getBoundingClientRect();
    });

    elem.addEventListener("mousemove", (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      const left = bbox.left;
      const top = bbox.top;
      const width = bbox.width;
      const height = bbox.height;

      const moveX = (mouseX - (left + width / 2)) * 0.5;
      const moveY = (mouseY - (top + height / 2)) * 0.5;

      gsap.to(elem, {
        x: moveX,
        y: moveY,
        duration: 0.6,
        ease: "power3.out",
      });

      // Jika elemen adalah tombol, gerakkan juga teks di dalamnya
      if (elem.classList.contains("magnetic-btn")) {
        gsap.to(elem.querySelector("span"), {
          x: moveX * 0.4,
          y: moveY * 0.4,
          duration: 0.6,
          ease: "power3.out",
        });
      }
    });

    elem.addEventListener("mouseleave", () => {
      gsap.to(elem, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)",
      });
      if (elem.classList.contains("magnetic-btn")) {
        gsap.to(elem.querySelector("span"), {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.3)",
        });
      }
    });
  });
});
