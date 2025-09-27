// ========================================================
// JavaScript عام لجميع صفحات الموقع
// ========================================================

// ========== التعليقات في صفحة الهوم ==========
if (document.querySelector(".customer-reviews")) {
  const reviews = document.querySelectorAll(".customer-reviews article");
  let currentReviewIndex = 0;
  let autoSlide;

  function showReview(index) {
    reviews.forEach((review, i) => {
      review.style.display = i === index ? "block" : "none";
    });
  }

  function startAutoSlide() {
    autoSlide = setInterval(() => {
      currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
      showReview(currentReviewIndex);
    }, 10000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  const reviewsSection = document.querySelector(".customer-reviews");
  const leftArrow = document.createElement("button");
  const rightArrow = document.createElement("button");
  leftArrow.textContent = "⟵";
  rightArrow.textContent = "⟶";
  leftArrow.className = rightArrow.className = "review-arrow";
  leftArrow.style.margin = rightArrow.style.margin = "10px";

  reviewsSection.insertBefore(leftArrow, reviewsSection.firstChild);
  reviewsSection.appendChild(rightArrow);

  [leftArrow, rightArrow].forEach((arrow, i) => {
    arrow.addEventListener("click", () => {
      currentReviewIndex = (currentReviewIndex + (i === 0 ? -1 : 1) + reviews.length) % reviews.length;
      showReview(currentReviewIndex);
      resetAutoSlide();
    });
  });

  showReview(currentReviewIndex);
  startAutoSlide();
}

// ========== تفاعل عام في باقي الصفحات ==========
document.addEventListener("DOMContentLoaded", () => {
  // تفاعل مع الأزرار
  document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      console.log("Button clicked:", btn.textContent);
    });
  });

  // التحقق من النماذج (Form Validation)
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      const inputs = form.querySelectorAll("input, textarea");
      let valid = true;

      inputs.forEach((input) => {
        if (!input.value.trim()) {
          alert("الرجاء تعبئة جميع الحقول.");
          input.focus();
          valid = false;
        }
      });

      if (!valid) e.preventDefault();
    });
  });

  // ========== تأثير Fade-in ==========
  const fadeElements = document.querySelectorAll(".about-text, .about-video, .contact-form-container, .contact-map");
  fadeElements.forEach((el) => {
    if (el) {
      el.style.opacity = 0;
      setTimeout(() => {
        el.style.transition = "opacity 1s ease-in-out";
        el.style.opacity = 1;
      }, 300);
    }
  });

  // ========== عداد تنازلي ==========
  const countdownContainer = document.querySelector(".countdown");
  if (countdownContainer) {
    let timeLeft = 60; // 60 ثانية
    countdownContainer.textContent = العرض ينتهي خلال: ${timeLeft} ثانية;

    const timer = setInterval(() => {
      timeLeft--;
      countdownContainer.textContent = العرض ينتهي خلال: ${timeLeft} ثانية;

      if (timeLeft <= 0) {
        clearInterval(timer);
        countdownContainer.textContent = "انتهى العرض.";
      }
    }, 1000);
  }

  // ========== تأثير Scroll Reveal ==========
  const scrollElements = document.querySelectorAll(".scroll-effect");
  window.addEventListener("scroll", () => {
    scrollElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.style.opacity = 1;
        el.style.transform = "translateY(0)";
        el.style.transition = "opacity 1s ease, transform 1s ease";
      }
    });
  });
});

// ========== بيانات جميع الكتب ==========
const books = [{ id: 1, title: "The Pragmatic Programmer", author: "Andrew Hunt", quote: "Care about your craft.", price: 15, sold: 120, remaining: 3, image: "../images/the_pragmatic_programmer.jpg" },
  { id: 2, title: "Clean Code", author: "Robert C. Martin", quote: "Clean code always looks like it was written by someone who cares.", price: 23, sold: 61, remaining: 9, image: "../images/clean_code.jpg" },
  { id: 3, title: "Eloquent JavaScript", author: "Marijn Haverbeke", quote: "A modern introduction to programming.", price: 20, sold: 80, remaining: 10, image: "../images/eloquent_javascript.jpg" },
  { id: 4, title: "To Kill a Mockingbird", author: "Harper Lee", quote: "A story of justice and morality seen through a child's eyes.", price: 12, sold: 150, remaining: 20, image: "../images/to_kill_a_mockingbird.jpg" },
  { id: 5, title: "Pride and Prejudice", author: "Jane Austen", quote: "Love and social prejudice in 19th century England.", price: 10, sold: 90, remaining: 15, image: "../images/pride_and_prejudice.jpg" },
  { id: 6, title: "The Great Gatsby", author: "F. Scott Fitzgerald", quote: "The pursuit of a lost love in 1920s America.", price: 14, sold: 130, remaining: 10, image: "../images/the_great_gatsby.jpg" },
  { id: 7, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", quote: "Exploring fast and slow thinking in decision making.", price: 18, sold: 70, remaining: 25, image: "../images/thinking_fast_and_slow.jpg" }
];

// ========== تفاصيل الكتاب ==========
const bookImage = document.querySelector(".details-image img");
const bookTitle = document.querySelector(".details-info h2");
const bookAuthor = document.querySelector(".details-info p.author");
const bookQuote = document.querySelector(".details-info p.quote");
const bookPrice = document.querySelector(".details-info p.price");
const bookSold = document.querySelector(".details-info p.sold");
const addToCartBtn = document.querySelector(".details-info button");

let selectedBookId = localStorage.getItem("selectedBookId");
let selectedBook = books.find(book => book.id == selectedBookId);

if (selectedBook) {
  bookImage.src = selectedBook.image;
  bookTitle.textContent = selectedBook.title;
  bookAuthor.textContent = Author: ${selectedBook.author};
  bookQuote.textContent = "${selectedBook.quote}";
  bookPrice.textContent = Price: $${selectedBook.price};
  bookSold.textContent = Sold: ${selectedBook.sold} | Remaining: ${selectedBook.remaining};
}

addToCartBtn?.addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.id == selectedBook.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...selectedBook, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(${selectedBook.title} added to cart!);
});