// Текст автоматаар бичигдэж солигдох эффект
const words = ["Ирээдүйн Data Scientist.", "Судлаач.", "Асуултын хариултыг хайгч."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = "Би бол " + currentWord.substring(0, charIndex);

    let typeSpeed = isDeleting ? 40 : 120;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2200; // Үг бүтэн бичигдээд 2.2 секунд зогсоно
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 400; 
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Скролл хийхэд цэсний өнгө өөрчлөгдөх
window.addEventListener("scroll", function() {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});