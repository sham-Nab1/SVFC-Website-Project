// ===================== PORTAL DROPDOWN =====================
const dropdowns = document.querySelectorAll(".has-dropdown");
dropdowns.forEach((dropdown) => {
  const button = dropdown.querySelector(".drop-btn");
  if (button) {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropdown.classList.toggle("active");
    });
  }
});
window.addEventListener("click", (e) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.contains(e.target)) dropdown.classList.remove("active");
  });
});

// ===================== HAMBURGER MENU =====================
(() => {
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("mainNav");
  const topNav = document.querySelector(".top-nav");
  if (!hamburger || !nav || !topNav) return;

  const topLinks = Array.from(topNav.querySelectorAll("a")).map((link) => {
    const li = document.createElement("li");
    li.classList.add("mobile-only");
    li.appendChild(link.cloneNode(true));
    return li;
  });
  topLinks.forEach((li) => nav.querySelector("ul").appendChild(li));

  hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
    hamburger.classList.toggle("active");
  });
})();

// ===================== CAROUSEL =====================
(() => {
  let currentIndex = 0;
  const carousel = document.getElementById("carousel");
  if (!carousel) return;
  const slides = carousel.querySelectorAll(":scope > div");
  const indicators = document.querySelectorAll(".indicator");

  function moveSlide(direction) {
    currentIndex = (currentIndex + direction + slides.length) % slides.length;
    updateCarousel();
  }
  function goToSlide(index) {
    currentIndex = index % slides.length;
    updateCarousel();
  }
  function updateCarousel() {
    carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
    indicators.forEach((dot, i) => {
      dot.style.backgroundColor = i === currentIndex ? "#ff00ff" : "#fff";
    });
  }
  function autoPlay() {
    setInterval(() => moveSlide(1), 4000);
  }

  window.addEventListener("load", autoPlay);
  window.moveSlide = moveSlide;
  window.goToSlide = goToSlide;
})();

// ===================== COUNTERS =====================
(() => {
  function animateCount(id, start, end, duration) {
    const el = document.getElementById(id);
    if (!el) return;
    let startTime = null;
    function update(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      el.textContent = Math.floor(
        progress * (end - start) + start
      ).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
  animateCount("counter1", 0, 1200, 9000);
  animateCount("counter2", 0, 3040, 8000);
  animateCount("counter3", 0, 45, 10000);
})();

// ===================== LIGHTBOX =====================
function openLightbox(img) {
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightbox-img");
  if (!box || !boxImg) return;
  box.style.display = "flex";
  boxImg.src = img.src;
}
function closeLightbox() {
  const box = document.getElementById("lightbox");
  if (box) box.style.display = "none";
}

// ===================== FAQ =====================
(() => {
  const accordions = document.querySelectorAll(".accordion");
  accordions.forEach((acc) => {
    const header = acc.querySelector(".accordion-header");
    if (!header) return;
    header.addEventListener("click", () => {
      acc.classList.toggle("active");
      const content = acc.querySelector(".accordion-content");
      content.style.maxHeight = acc.classList.contains("active")
        ? content.scrollHeight + "px"
        : null;
    });
  });
})();

// ===================== ADMISSION POLICY ACCORDION =====================
(() => {
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const headerWrapper = item.querySelector(".accordion-header-wrapper");
    const symbol = item.querySelector(".accordion-symbol");
    const body = item.querySelector(".accordion-body");

    headerWrapper.addEventListener("click", () => {
      // Close others first (optional, for one open at a time)
      accordionItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("active");
          const otherBody = other.querySelector(".accordion-body");
          const otherSymbol = other.querySelector(".accordion-symbol");
          otherBody.style.maxHeight = null;
          if (otherSymbol) otherSymbol.textContent = "+";
        }
      });

      // Toggle current item
      const isActive = item.classList.toggle("active");
      body.style.maxHeight = isActive ? body.scrollHeight + "px" : null;
      symbol.textContent = isActive ? "−" : "+";
    });
  });
})();

// ===================== ADMISSION PAGE LIGHTBOXES =====================
(() => {
  const filmImages = document.querySelectorAll(".film-strip img");
  const filmLightbox = document.getElementById("filmLightbox");
  const filmClose = document.getElementById("filmClose");
  const filmImg = filmLightbox ? filmLightbox.querySelector("img") : null;
  if (filmImages.length && filmLightbox && filmImg && filmClose) {
    filmImages.forEach((img) => {
      img.addEventListener("click", () => {
        filmLightbox.classList.add("active");
        filmImg.src = img.src;
      });
    });
    filmClose.addEventListener("click", () =>
      filmLightbox.classList.remove("active")
    );
  }

  const pubmatImages = document.querySelectorAll(".pubmat-gallery img");
  const pubmatLightbox = document.getElementById("pubmatLightbox");
  const pubmatClose = document.getElementById("pubmatClose");
  const pubmatImg = pubmatLightbox ? pubmatLightbox.querySelector("img") : null;
  if (pubmatImages.length && pubmatLightbox && pubmatClose && pubmatImg) {
    pubmatImages.forEach((img) => {
      img.addEventListener("click", () => {
        pubmatLightbox.classList.add("active");
        pubmatImg.src = img.src;
      });
    });
    pubmatClose.addEventListener("click", () =>
      pubmatLightbox.classList.remove("active")
    );
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (filmLightbox) filmLightbox.classList.remove("active");
      if (pubmatLightbox) pubmatLightbox.classList.remove("active");
    }
  });
})();

// ===================== JOBS PAGE =====================
(() => {
  const jobsContainer = document.getElementById("jobsContainer");
  if (!jobsContainer) return;

  const titleFilter = document.getElementById("titleFilter");
  const departmentFilter = document.getElementById("departmentFilter");
  const sidebar = document.getElementById("sidebar");
  const jobTitle = document.getElementById("job-title");
  const jobDescription = document.getElementById("job-description");

  const jobs = [
    { title: "IT Instructor", department: "IT" },
    { title: "PE Teacher", department: "PE" },
    { title: "Registrar Assistant", department: "Registrar" },
    { title: "Substitute Teacher", department: "Substitute Teacher" },
    { title: "Music Instructor", department: "Music" },
    { title: "SPED Teacher", department: "SPED" },
    { title: "English Teacher", department: "English" },
    { title: "Science Teacher", department: "Science" },
    { title: "Math Teacher", department: "Math" },
    { title: "Guidance Counselor", department: "Guidance" },
  ];

  function renderJobs(arr) {
    jobsContainer.innerHTML = "";
    arr.forEach((job) => {
      const card = document.createElement("div");
      card.className = "job-card";
      card.innerHTML = `
        <h3>${job.title}</h3>
        <div class="job-meta">
          <span><i class="fas fa-building"></i> SVFC</span>
          <span><i class="fas fa-map-marker-alt"></i> Caloocan</span>
          <span><i class="fas fa-tags"></i> ${job.department}</span>
        </div>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      `;
      card.addEventListener("click", () => openSidebar(job));
      jobsContainer.appendChild(card);
    });

    jobsContainer.style.justifyContent =
      arr.length < 3 ? "center" : "flex-start";
  }

  function filterJobs() {
    const title = titleFilter.value.toLowerCase();
    const dept = departmentFilter.value;
    const filtered = jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(title) &&
        (dept === "" || j.department === dept)
    );
    renderJobs(filtered);
  }

  function openSidebar(job) {
    jobTitle.textContent = job.title;
    jobDescription.innerHTML = `
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    `;
    sidebar.classList.add("active");
  }

  function closeSidebar() {
    sidebar.classList.remove("active");
  }

  titleFilter.addEventListener("input", filterJobs);
  departmentFilter.addEventListener("change", filterJobs);
  renderJobs(jobs);

  window.closeSidebar = closeSidebar;
})();
