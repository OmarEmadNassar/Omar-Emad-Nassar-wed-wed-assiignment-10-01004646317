// ^ Write your JavaScript code here
var darkModeToggle = document.getElementById("theme-toggle-button");
var html = document.documentElement; 
var links = document.querySelectorAll("nav a")
var sections = document.querySelectorAll("section")

var nextTestimonial = document.getElementById("next-testimonial");
var prevTestimonial = document.getElementById("prev-testimonial");
var testimonialsCarousel = document.getElementById("testimonials-carousel");

var cardWidth = document.querySelector(".testimonial-card").offsetWidth;
var carouselIndicator = document.querySelectorAll(".carousel-indicator")////.offsetWidth; 
var currentIndex = 0;

//!! DARK MODE 
if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}


darkModeToggle.addEventListener("click", function () {
  html.classList.toggle("dark");

  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
//???????????????????????????????????????????????????????????????????????????????????????????????????

//!!! SCROLLING
window.addEventListener("scroll", changeLinksState)
function changeLinksState() {
    var currentId = "";
    for (let i = 0; i < links.length; i++) {
        if (scrollY >= sections[i].offsetTop - 100) {
        currentId = sections[i].getAttribute("id");
    }
        for (let j = 0; j < links.length; j++) {
            if (links[j].getAttribute('href') == `#${currentId}`) {
                links[j].classList.add('active')
            } else {
                links[j].classList.remove('active')
            }
            
        }
    }
}
changeLinksState() 
//???????????????????????????????????????????????????????????????????????????????????????????????????
//!!  معرض المشاريع

var portfolioFilters = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

portfolioFilters.forEach(function (filterBtn) {
  filterBtn.addEventListener("click", function () {
    var selectedFilter = filterBtn.dataset.filter;

    portfolioFilters.forEach(function (btn) {
      var isActive = btn === filterBtn;
      btn.classList.toggle("active", isActive);

      if (isActive) {
        btn.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        btn.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
      } else {
        btn.classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        btn.classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
      }
    });

    portfolioItems.forEach(function (item) {
      var itemCategory = item.dataset.category;
      var shouldShow = selectedFilter === "all" || itemCategory === selectedFilter;

      if (shouldShow) {
        item.style.display = ""; 
        requestAnimationFrame(function () {
          item.classList.remove("hide");
        });
      } else {
        item.classList.add("hide"); 
        setTimeout(function () {
          if (item.classList.contains("hide")) {
            item.style.display = "none";
          }
        }, 400);
      }
    });
  });
});

//???????????????????????????????????????????????????????????????????????????????????????????????????

//!! SLIDES CAROUSL
nextTestimonial.addEventListener("click", function () {
  currentIndex++;
  if (currentIndex == 4) currentIndex = 0;
  slide();
});

prevTestimonial.addEventListener("click", function () {
  currentIndex--;
  if (currentIndex < 0) currentIndex = 3;
  slide();
});

carouselIndicator.forEach(function (dot) {
  dot.addEventListener("click", function () {
    currentIndex = parseInt(dot.dataset.index, 10);
    slide();
  });
});

function slide() {
  testimonialsCarousel.style.transform = `translateX(${cardWidth * currentIndex}px)`;
  updateActiveDot();
}

function updateActiveDot() {
  carouselIndicator.forEach(function (dot, i) {
    var isActive = i === currentIndex;
    dot.classList.toggle("bg-accent", isActive);
    dot.classList.toggle("bg-slate-400", !isActive);      
    dot.classList.toggle("dark:bg-slate-600", !isActive);
    dot.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}
updateActiveDot();
//???????????????????????????????????????????????????????????????????????????????????????????????????


// !!! VALADATION
var form = document.querySelector('form[aria-label="نموذج التواصل"]');

var fullNameInput = document.getElementById("full-name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var projectDetailsInput = document.getElementById("project-details");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  clearErrors();

  var isValid = true;

  if (fullNameInput.value.trim().length < 3) {
    showError(fullNameInput, "من فضلك أدخل اسمك الكامل");
    isValid = false;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "من فضلك أدخل بريد إلكتروني صحيح");
    isValid = false;
  }

  var phoneValue = phoneInput.value.trim();
  var phonePattern = /^(\+20|0020|0)?1[0125]\d{8}$/;
  if (phoneValue !== "" && !phonePattern.test(phoneValue)) {
    showError(phoneInput, "من فضلك أدخل رقم هاتف صحيح");
    isValid = false;
  }

  if (projectDetailsInput.value.trim().length < 10) {
    showError(projectDetailsInput, "من فضلك اكتب تفاصيل أكثر عن مشروعك");
    isValid = false;
  }

  if (isValid) {

    Swal.fire({
      icon: "success",
      title: "تم الإرسال بنجاح!",
      text: "هوصلك رد في أقرب وقت ممكن",
      confirmButtonText: "تمام",
      confirmButtonColor: "#8b5cf6", 
      background: "#1e1e1e",
    });

  } else {
    Swal.fire({
      icon: "error",
      title: "في مشكلة في عندك يا وحش",
      text: "من فضلك راجع الي ناقص وحاول تاني",
      confirmButtonText: "حسناً",
      confirmButtonColor: "#8b5cf6",
      background: "#282626",
    });
  }
});

function showError(fieldElement, message) {
  fieldElement.classList.add("border-red-500");

  var errorEl = document.createElement("p");
  errorEl.className = "error-message text-red-500 text-sm mt-2";
  errorEl.textContent = message;

  fieldElement.insertAdjacentElement("afterend", errorEl);
}

function clearErrors() {
  document.querySelectorAll(".error-message").forEach(function (el) {
    el.remove();
  });
  document.querySelectorAll(".border-red-500").forEach(function (el) {
    el.classList.remove("border-red-500");
  });
}

//???????????????????????????????????????????????????????????????????????????????????????????????????

// !!! scroll-to-top

var scrollToTopBtn = document.getElementById("scroll-to-top");

// Show/hide the button based on scroll position
window.addEventListener("scroll", function () {
  if (window.scrollY > 350) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollToTopBtn.classList.add("opacity-0", "invisible");
    scrollToTopBtn.classList.remove("opacity-100", "visible");
  }
});

// Scroll smoothly to the top when clicked
scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
  });
});

//???????????????????????????????????????????????????????????????????????????????????????????????????

// !!! SETTING BUTTON


var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var fontOptions = document.querySelectorAll(".font-option");
var themeColorsGrid = document.getElementById("theme-colors-grid");
var resetSettings = document.getElementById("reset-settings");

var DEFAULT_FONT = "tajawal";
var DEFAULT_COLOR = "#8b5cf6"; 

var themeColors = [
  {value: "#8b5cf6" },
  {value: "#3b82f6" },
  {value: "#10b981" },
  {value: "#ec4899" },
  {value: "#f97316" },
  {value: "#ef4444" },
  {value: "#06b6d4" },
  {value: "#eab308" },
];


settingsToggle.addEventListener("click", function () {
  var isOpen = settingsSidebar.classList.contains("translate-x-full") === false;

  if (isOpen) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeSettings.addEventListener("click", closeSidebar);

function openSidebar() {
  settingsSidebar.classList.remove("translate-x-full");
}

function closeSidebar() {
  settingsSidebar.classList.add("translate-x-full");
}


fontOptions.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var fontName = btn.dataset.font; 
    applyFont(fontName);
    localStorage.setItem("selectedFont", fontName);
  });
});

function applyFont(fontName) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + fontName);

  fontOptions.forEach(function (btn) {
    var isActive = btn.dataset.font === fontName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive ? "true" : "false");
  });
}


themeColors.forEach(function (color) {
  var swatch = document.createElement("button");
  swatch.type = "button";
swatch.className = `theme-color-swatch relative w-12 h-12 rounded-full ring-2 ring-offset-2 ring-transparent ring-offset-white dark:ring-offset-slate-900 hover:scale-110 transition-all cursor-pointer flex items-center justify-center`;  
  swatch.style.backgroundColor = color.value;
  swatch.dataset.color = color.value;

  swatch.innerHTML = '<i class="fa-solid fa-check text-white text-sm opacity-0 transition-opacity duration-200"></i>';

  swatch.addEventListener("click", function () {
    applyColor(color.value);
    localStorage.setItem("selectedColor", color.value);
  });

  themeColorsGrid.appendChild(swatch);
});

function applyColor(colorValue) {

  document.documentElement.style.setProperty("--color-primary", colorValue);

  document.querySelectorAll(".theme-color-swatch").forEach(function (swatch) {
    var isActive = swatch.dataset.color === colorValue;
    var checkIcon = swatch.querySelector("i");

    swatch.classList.toggle("ring-slate-800", isActive);
    swatch.classList.toggle("dark:ring-white", isActive);
    swatch.classList.toggle("ring-transparent", !isActive);

    checkIcon.classList.toggle("opacity-100", isActive);
    checkIcon.classList.toggle("opacity-0", !isActive);

  });
}


resetSettings.addEventListener("click", function () {
  applyFont(DEFAULT_FONT);
  applyColor(DEFAULT_COLOR);
  localStorage.removeItem("selectedFont");
  localStorage.removeItem("selectedColor");
});


var savedFont = localStorage.getItem("selectedFont") || DEFAULT_FONT;
var savedColor = localStorage.getItem("selectedColor") || DEFAULT_COLOR;

applyFont(savedFont);
applyColor(savedColor);

closeSettings.addEventListener("click", closeSidebar);

document.addEventListener("click", function (e) {
  var clickedInsideSidebar = settingsSidebar.contains(e.target);
  var clickedToggleButton = settingsToggle.contains(e.target);
  var sidebarIsOpen = !settingsSidebar.classList.contains("translate-x-full");

  if (sidebarIsOpen && !clickedInsideSidebar && !clickedToggleButton) {
    closeSidebar();
  }
});
