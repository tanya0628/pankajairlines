const navItems = document.querySelectorAll(
    '.travel-nav-container > a.travel-nav-item'
);

navItems.forEach(item => {
    item.addEventListener('click', function(e) {

        // Only prevent navigation for placeholder links
        if (this.getAttribute('href') === '#') {
            e.preventDefault();
        }

        navItems.forEach(nav => {
            nav.classList.remove('active');
        });

        this.classList.add('active');
    });
});

// More Dropdown

const moreBtn = document.getElementById('moreBtn');
const moreDropdown = document.getElementById('moreDropdown');

moreBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    moreDropdown.classList.toggle('show');
});

document.addEventListener('click', function (e) {
    if (!e.target.closest('.travel-more')) {
        moreDropdown.classList.remove('show');
    }
});



/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});


/* AUTOMATIC HERO IMAGE SLIDER */

const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll(".slider-dots button")];

const heroEyebrow = document.getElementById("heroEyebrow");
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");
const slideNumber = document.getElementById("slideNumber");
const heroContent = document.getElementById("heroContent");

const slideContent = [
  {
    eyebrow: "The Ultimate Way To",
    title: "Travel In Style",
    description: "Let's start your journey with us, your dream will come true."
  },
  {
    eyebrow: "Beyond Ordinary",
    title: "Discover New Horizons",
    description: "Experience the freedom to explore destinations your way."
  },
  {
    eyebrow: "Business Meets Comfort",
    title: "Fly Without Limits",
    description: "Make your next business journey a more personal experience."
  },
  {
    eyebrow: "Your Journey, Your Rules",
    title: "Luxury In The Sky",
    description: "Make every moment of your journey feel exceptional."
  }
];

let currentSlide = 0;
let sliderTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });

  heroEyebrow.textContent = slideContent[currentSlide].eyebrow;
  heroTitle.textContent = slideContent[currentSlide].title;
  heroDescription.textContent = slideContent[currentSlide].description;
  slideNumber.textContent = String(currentSlide + 1).padStart(2, "0");

  /* Replay text animation on each slide */
  heroContent.style.animation = "none";
  void heroContent.offsetWidth;
  heroContent.style.animation = "heroContent 1s both";
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function startSlider() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(nextSlide, 5000);
}

document.getElementById("nextSlide").addEventListener("click", () => {
  nextSlide();
  startSlider();
});

document.getElementById("prevSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
  startSlider();
});

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    showSlide(Number(dot.dataset.slide));
    startSlider();
  });
});

const hero = document.querySelector(".hero");

hero.addEventListener("mouseenter", () => clearInterval(sliderTimer));
hero.addEventListener("mouseleave", startSlider);

hero.addEventListener("focusin", () => clearInterval(sliderTimer));
hero.addEventListener("focusout", startSlider);

startSlider();


/* SCROLL REVEAL ANIMATIONS */

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


/* BACK TO TOP */

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 400);
}, { passive: true });

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


/* ENQUIRY FORM DEMO */

const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");
const travelDate = document.getElementById("travelDate");

travelDate.min = new Date().toLocaleDateString("en-CA");

enquiryForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!enquiryForm.reportValidity()) return;

  formMessage.style.display = "block";
  formMessage.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
});


/* DYNAMIC COPYRIGHT YEAR */

document.getElementById("year").textContent = new Date().getFullYear();
