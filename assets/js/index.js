
const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section[id]');
const themeButon = document.getElementById('theme-toggle-button');
const htmlEle = document.getElementsByTagName('html');
const filterButtons = document.querySelectorAll('[data-filter]');
const portfolioItems = document.querySelectorAll('[data-category]');
const scrolltotopButtn = document.getElementById('scroll-to-top');
const gearIcon = document.getElementById('settings-toggle');
const closeSettingButon = document.getElementById('close-settings');
const settingsSideBar = document.getElementById('settings-sidebar');
const carousel = document.getElementById('testimonials-carousel');
const prevBtn = document.getElementById('prev-testimonial');
const nextBtn = document.getElementById('next-testimonial');
const indicators = document.querySelectorAll('.carousel-indicator');
const cards = document.querySelectorAll('.testimonial-card');

//set stored settings
function setStoredSettings() {
    //set theme
    if (localStorage.getItem('theme') == 'light')
        htmlEle[0].classList.remove('dark')


}
//Function to determine which section is active
function setActiveNav() {
    let currentScroll = window.scrollY;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        if (currentScroll >= sectionTop - 150 &&
            currentScroll < sectionTop + sectionHeight - 150) {

            // Remove active class from all links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            // Add active class to corresponding nav link
            const activeLink = document.querySelector(`nav a[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }

        // to show or hide scroll to top buton while scrolling although.
        if (currentScroll > 500) {
            scrolltotopButtn.classList.remove('invisible', 'opacity-0')

        }
        else
            scrolltotopButtn.classList.add('invisible', 'opacity-0')

    });
}

//toggle theme
function toggleTheme() {
    if (htmlEle[0].classList.contains('dark')) {
        htmlEle[0].classList.remove('dark')
        localStorage.setItem('theme', 'light')
    }
    else {

        htmlEle[0].classList.add('dark')
        localStorage.setItem('theme', 'dark')
    }
}

//toggle settings sidebar stat
function opensettingSideBar() {
    settingsSideBar.classList.remove('translate-x-full');
    gearIcon.style.right = '20rem';

}

function closSettingsSidBar() {
    settingsSideBar.classList.add('translate-x-full');
    gearIcon.style.right = '0';

}


// Function to update Portofolio button states
function updatePortofolioButtonState(activeButton) {
    const activeClasses = ['bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white'];
    const inactiveClasses = ['bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700'];

    filterButtons.forEach(btn => {
        if (btn === activeButton) {
            btn.classList.remove(...inactiveClasses);
            btn.classList.add(...activeClasses, 'active');
            btn.setAttribute('aria-pressed', 'true');
        } else {
            btn.classList.remove(...activeClasses, 'active');
            btn.classList.add(...inactiveClasses);
            btn.setAttribute('aria-pressed', 'false');
        }
    });
}

// Function to filter portfolio data
function filterPortofolioData(category) {
    portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            item.style.opacity = '1';
        } else {
            item.style.opacity = '0';
            item.style.display = 'none';
        }
    });
}

// carousel functions
let currentIndex = 0;

function updateCarousel() {
  const cardWidth = cards[0].offsetWidth;
  const offset = currentIndex * cardWidth;
  carousel.style.transform = `translateX(${offset}px)`;
  updateIndicators();
}

function updateIndicators() {
  indicators.forEach((indicator, index) => {
    if (index === currentIndex) {
      indicator.classList.remove('bg-slate-400', 'dark:bg-slate-600');
      indicator.classList.add('bg-accent');
      indicator.setAttribute('aria-selected', 'true');
    } else {
      indicator.classList.remove('bg-accent');
      indicator.classList.add('bg-slate-400', 'dark:bg-slate-600');
      indicator.setAttribute('aria-selected', 'false');
    }
  });
}

function nextSlide() {
  if (currentIndex < 3) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  
  updateCarousel();
}

function prevSlide() {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = 3;
  }
  
  updateCarousel();
}

// Navigate to specific slide
function goToSlide(index) {
  currentIndex = index;
  updateCarousel();
}


// Listen for scroll events
window.addEventListener('scroll', setActiveNav);

// Add click event listeners
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');
        updatePortofolioButtonState(button);
        filterPortofolioData(filterValue);
    });
});

//add Click event on gear icon
gearIcon.addEventListener('click', opensettingSideBar) 
closeSettingButon.addEventListener('click', closSettingsSidBar) 
//add event listner fo scroll to top button
scrolltotopButtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})

// add event for toggle theme button
themeButon.addEventListener('click', toggleTheme)

//carousel listners
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

indicators.forEach((indicator) => {
  indicator.addEventListener('click', () => {
    const index = parseInt(indicator.getAttribute('data-index'));
    goToSlide(index);
  });
});


// Set initial active state on page load
setActiveNav();
setStoredSettings();

updateIndicators()

