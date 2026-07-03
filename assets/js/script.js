'use strict';



/**
 * add event on element
 */

const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
}



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const toggleNavbar = function () { navbar.classList.toggle("active"); }

addEventOnElem(navTogglers, "click", toggleNavbar);

const closeNavbar = function () { navbar.classList.remove("active"); }

addEventOnElem(navLinks, "click", closeNavbar);



/**
 * faq accordion
 */

const faqItems = document.querySelectorAll(".faq-item");

const toggleFaq = function () {
  this.classList.toggle("active");
}

addEventOnElem(faqItems, "click", toggleFaq);



/**
 * read more toggle
 */

const readMoreBtns = document.querySelectorAll(".read-more-btn");

const toggleReadMore = function (e) {
  e.preventDefault();
  const moreText = this.parentElement.querySelector(".more-text");
  if (!moreText) return;
  const isOpen = moreText.classList.toggle("show");
  this.classList.toggle("active");
  this.textContent = isOpen ? "Read Less" : "Read More";
}

addEventOnElem(readMoreBtns, "click", toggleReadMore);



/**
 * counter animation
 */

const achvNumbers = document.querySelectorAll(".achv-number");

const animateCounter = function () {
  achvNumbers.forEach(el => {
    const target = parseInt(el.getAttribute("data-count"));
    const current = parseInt(el.textContent);
    if (current < target) {
      const inc = Math.ceil((target - current) / 20);
      el.textContent = current + inc;
      requestAnimationFrame(animateCounter);
    } else {
      el.textContent = target;
    }
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter();
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if (achvNumbers.length) {
  counterObserver.observe(achvNumbers[0].closest(".achv-list"));
}



/**
 * header & back top btn active
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});