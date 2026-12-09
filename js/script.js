// 1. Плавное появление при скролле
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  const elementVisible = 100;

  reveals.forEach((reveal) => {
    const elementTop = reveal.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      reveal.classList.add('active');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// 2. Валидация формы
const form = document.getElementById("bookingForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const success = document.getElementById("success");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success.textContent = "";
    success.style.color = "#ff4d4d";

    if (nameInput.value.trim() === "") {
      success.textContent = "Введите ваше имя";
      return;
    }
    if (phoneInput.value.trim() === "") {
      success.textContent = "Введите номер телефона";
      return;
    }

    success.textContent = "Заявка принята! Мы перезвоним.";
    success.style.color = "#ccff00"; // Лаймовый цвет
    form.reset();
  });
}
