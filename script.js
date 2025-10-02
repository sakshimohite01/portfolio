
    const btn = document.getElementById('theme-toggle');
    btn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');

      if (document.body.classList.contains('light-theme')) {
        btn.textContent = "🌞 Light Mode";
      } else {
        btn.textContent = "🌙 Dark Mode";
      }
    });

window.addEventListener('load', () => {
  const popup = document.createElement('div');
  popup.classList.add('popup');
  popup.innerText = "Hello, Sakshi!";
  document.body.appendChild(popup);

  setTimeout(() => {
    popup.classList.add('show');
  }, 100);

  setTimeout(() => {
    popup.classList.remove('show');
    setTimeout(() => popup.remove(), 500);
  }, 3000);
});
  
const texts = ["Software Engineer","Web Developer", "Java Enthusiast"];
let index = 0;
let charIndex = 0;
const typedText = document.querySelector(".typed-text");

function type() {
  if(charIndex < texts[index].length){
    typedText.textContent += texts[index].charAt(charIndex);
    charIndex++;
    setTimeout(type, 150);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if(charIndex > 0){
    typedText.textContent = texts[index].substring(0, charIndex-1);
    charIndex--;
    setTimeout(erase, 100);
  } else {
    index = (index + 1) % texts.length;
    setTimeout(type, 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if(texts.length) setTimeout(type, 1000);
});
