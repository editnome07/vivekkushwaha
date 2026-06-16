// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

// Navbar Animation
gsap.from(".logo", {
  y: -30,
  opacity: 0,
  duration: 1
});

gsap.from("nav a", {
  y: -20,
  opacity: 0,
  duration: 1,
  stagger: 0.1
});

// Hero Section Timeline
const heroTimeline = gsap.timeline();

heroTimeline.from(".tag", {
  opacity: 0,
  y: 30,
  duration: 0.8,
  delay: 0.2
})
.from("h1", {
  opacity: 0,
  y: 40,
  duration: 0.8
}, "-=0.4")
.from(".hero p", {
  opacity: 0,
  y: 30,
  duration: 0.8
}, "-=0.4")
.from(".btn-group", {
  opacity: 0,
  y: 30,
  duration: 0.8
}, "-=0.4")
.from(".profile-photo-container", {
  opacity: 0,
  scale: 0.8,
  duration: 1,
  ease: "back.out(1.7)"
}, "-=0.6")
.from(".hero-card", {
  opacity: 0,
  x: 50,
  duration: 1
}, "-=0.5");

// Reusable Function to Animate Grid Cards on Scroll
function animateCards(selector) {
  const cards = document.querySelectorAll(selector);
  
  cards.forEach((card) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%"
      },
      opacity: 0,
      y: 50,
      duration: 0.8
    });
  });
}

// Trigger animations for sections
animateCards('.about-card');
animateCards('.company-card');

// Animate Section Titles & Subtitles
const sectionHeaders = document.querySelectorAll('.section-title, .section-subtitle');
sectionHeaders.forEach((header) => {
  gsap.from(header, {
    scrollTrigger: {
      trigger: header,
      start: "top 90%"
    },
    opacity: 0,
    y: 30,
    duration: 0.8
  });
});