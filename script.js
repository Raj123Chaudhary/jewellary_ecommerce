// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll <= 0) {
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)";
  }

  lastScroll = currentScroll;
});

// Filter tabs functionality
const tabs = document.querySelectorAll(".tab");
const productCards = document.querySelectorAll(".product-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active class from all tabs
    tabs.forEach((t) => t.classList.remove("active"));

    // Add active class to clicked tab
    tab.classList.add("active");

    // Animate product cards
    productCards.forEach((card, index) => {
      card.style.animation = "none";
      setTimeout(() => {
        card.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s backwards`;
      }, 10);
    });
  });
});

// Wishlist functionality
const wishlistBtns = document.querySelectorAll(".wishlist-btn");

wishlistBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    if (btn.textContent === "♡") {
      btn.textContent = "♥";
      btn.style.color = "#e74c3c";
    } else {
      btn.textContent = "♡";
      btn.style.color = "";
    }

    // Add animation
    btn.style.transform = "scale(1.3)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 200);
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});

// Product card hover effects
const productCardElements = document.querySelectorAll(".product-card");

productCardElements.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-5px)";
    card.style.transition = "transform 0.3s ease";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

// Mobile menu toggle
const menuBtn = document.querySelector(".nav-icon");
let menuOpen = false;

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menuOpen = !menuOpen;

    if (menuOpen) {
      // Create mobile menu
      const mobileMenu = document.createElement("div");
      mobileMenu.className = "mobile-menu";
      mobileMenu.innerHTML = `
                <div class="mobile-menu-content">
                    <button class="close-menu">✕</button>
                    <a href="#" class="mobile-link">ENGAGEMENT</a>
                    <a href="#" class="mobile-link">WEDDING</a>
                    <a href="#" class="mobile-link">FINE JEWELRY</a>
                    <a href="#" class="mobile-link">COLLECTIONS</a>
                    <a href="#" class="mobile-link">ABOUT</a>
                    <a href="#" class="mobile-link">CONTACT</a>
                </div>
            `;

      document.body.appendChild(mobileMenu);

      // Add styles for mobile menu
      const style = document.createElement("style");
      style.textContent = `
                .mobile-menu {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: var(--color-primary);
                    z-index: 2000;
                    animation: slideInLeft 0.3s ease;
                }
                
                .mobile-menu-content {
                    display: flex;
                    flex-direction: column;
                    padding: 2rem;
                    gap: 1.5rem;
                }
                
                .close-menu {
                    align-self: flex-end;
                    background: transparent;
                    color: white;
                    font-size: 2rem;
                    padding: 0.5rem;
                    border: none;
                }
                
                .mobile-link {
                    color: white;
                    font-size: 1.2rem;
                    font-weight: 500;
                    letter-spacing: 0.1em;
                    padding: 1rem;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
                }
                
                @keyframes slideInLeft {
                    from {
                        transform: translateX(-100%);
                    }
                    to {
                        transform: translateX(0);
                    }
                }
            `;

      document.head.appendChild(style);

      // Close menu functionality
      const closeBtn = document.querySelector(".close-menu");
      closeBtn.addEventListener("click", () => {
        mobileMenu.remove();
        style.remove();
        menuOpen = false;
      });

      // Close on link click
      document.querySelectorAll(".mobile-link").forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.remove();
          style.remove();
          menuOpen = false;
        });
      });
    }
  });
}

// Lazy loading images
const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.classList.add("loading");
      observer.unobserve(img);
    }
  });
});

images.forEach((img) => imageObserver.observe(img));

// Add to cart animation
const addToCartBtns = document.querySelectorAll(".btn-small");

addToCartBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const originalText = btn.textContent;
    btn.textContent = "ADDED ✓";
    btn.style.background = "#2ecc71";
    btn.style.color = "white";

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = "";
      btn.style.color = "";
    }, 1500);
  });
});

// Scroll to top button
const scrollTopBtn = document.createElement("button");
scrollTopBtn.innerHTML = "↑";
scrollTopBtn.className = "scroll-top-btn";
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--color-primary);
    color: white;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 500) {
    scrollTopBtn.style.opacity = "1";
    scrollTopBtn.style.visibility = "visible";
  } else {
    scrollTopBtn.style.opacity = "0";
    scrollTopBtn.style.visibility = "hidden";
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

scrollTopBtn.addEventListener("mouseenter", () => {
  scrollTopBtn.style.transform = "scale(1.1)";
  scrollTopBtn.style.background = "var(--color-secondary)";
});

scrollTopBtn.addEventListener("mouseleave", () => {
  scrollTopBtn.style.transform = "scale(1)";
  scrollTopBtn.style.background = "var(--color-primary)";
});

// Newsletter signup (demo)
const createNewsletterPopup = () => {
  const popup = document.createElement("div");
  popup.className = "newsletter-popup";
  popup.innerHTML = `
        <div class="newsletter-content">
            <button class="close-newsletter">✕</button>
            <h3>Join Our Community</h3>
            <p>Subscribe to receive exclusive offers and updates</p>
            <input type="email" placeholder="Enter your email" class="newsletter-input">
            <button class="btn btn-primary newsletter-submit">SUBSCRIBE</button>
        </div>
    `;

  const style = document.createElement("style");
  style.textContent = `
        .newsletter-popup {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 3000;
            animation: fadeIn 0.3s ease;
        }
        
        .newsletter-content {
            background: white;
            padding: 3rem;
            border-radius: 8px;
            max-width: 500px;
            text-align: center;
            position: relative;
            animation: fadeInUp 0.4s ease;
        }
        
        .close-newsletter {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: transparent;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--color-gray);
        }
        
        .newsletter-content h3 {
            font-size: 2rem;
            margin-bottom: 1rem;
            font-family: var(--font-display);
        }
        
        .newsletter-content p {
            margin-bottom: 1.5rem;
            color: var(--color-gray);
        }
        
        .newsletter-input {
            width: 100%;
            padding: 1rem;
            border: 2px solid var(--color-light-gray);
            border-radius: 4px;
            font-size: 1rem;
            margin-bottom: 1rem;
            font-family: var(--font-body);
        }
        
        .newsletter-input:focus {
            outline: none;
            border-color: var(--color-primary);
        }
        
        .newsletter-submit {
            width: 100%;
        }
    `;

  document.head.appendChild(style);
  document.body.appendChild(popup);

  const closeBtn = popup.querySelector(".close-newsletter");
  closeBtn.addEventListener("click", () => {
    popup.remove();
    style.remove();
  });

  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.remove();
      style.remove();
    }
  });

  const submitBtn = popup.querySelector(".newsletter-submit");
  submitBtn.addEventListener("click", () => {
    const input = popup.querySelector(".newsletter-input");
    if (input.value) {
      alert("Thank you for subscribing!");
      popup.remove();
      style.remove();
    }
  });
};

// Show newsletter popup after 10 seconds
setTimeout(() => {
  if (!sessionStorage.getItem("newsletterShown")) {
    createNewsletterPopup();
    sessionStorage.setItem("newsletterShown", "true");
  }
}, 10000);

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  if (hero) {
    const scrolled = window.pageYOffset;
    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// Console branding
console.log(
  "%c LANI - Timeless Elegance ",
  "background: #1a4d3e; color: #d4af77; font-size: 20px; padding: 10px; font-family: serif;"
);
console.log(
  "%c Made with ♥ for jewelry lovers ",
  "color: #1a4d3e; font-size: 12px;"
);
