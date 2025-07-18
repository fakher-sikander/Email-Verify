// script.js
import { faqs } from './data.js';

document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll("[data-faq]");

  faqItems.forEach((item, index) => {
    const question = item.querySelector("[data-question]");
    const answer = item.querySelector("[data-answer]");
    const button = item.querySelector("[data-button]");
    const toggle = item.querySelector("[data-toggle]");

    // Load question and answer
    question.textContent = faqs[index]?.question || "No question";
    answer.textContent = faqs[index]?.answer || "No answer available.";

    // Toggle visibility on click
    toggle.addEventListener("click", () => {
      const isHidden = answer.classList.contains("hidden");

      // Hide all answers
      faqItems.forEach((block, i) => {
        block.querySelector("[data-answer]").classList.add("hidden");
        block.querySelector("[data-button]").textContent = "+";
      });

      // Show clicked one
      if (isHidden) {
        answer.classList.remove("hidden");
        button.textContent = "−";
      }
    });
  });
});
