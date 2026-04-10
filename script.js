// ===== INITIALIZE LUCIDE ICONS =====
document.addEventListener('DOMContentLoaded', function() {
  lucide.createIcons();
});

// ===== SMOOTH SCROLL =====
function scrollToSection(e, href) {
  if (e) e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  if (window.scrollY > 500) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
}, { passive: true });

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  document.getElementById('mobileOverlay').classList.toggle('open');
  document.getElementById('mobilePanel').classList.toggle('open');
}

// ===== TYPING EFFECT =====
const fullText = 'Since 1985 • Premium Bakery • Handcrafted with Love';
let charIndex = 0;
const typingEl = document.getElementById('typingText');
const typingInterval = setInterval(function() {
  if (charIndex <= fullText.length) {
    typingEl.textContent = fullText.slice(0, charIndex);
    charIndex++;
  } else {
    clearInterval(typingInterval);
  }
}, 45);

// ===== HERO CURSOR FOLLOW =====
const hero = document.getElementById('hero');
const orb1 = document.getElementById('orb1');
const orb2 = document.getElementById('orb2');
const orb3 = document.getElementById('orb3');
const cakeWrapper = document.getElementById('cakeWrapper');
const cake3d = document.getElementById('cake3d');

hero.addEventListener('mousemove', function(e) {
  const rect = hero.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  
  orb1.style.transform = 'translate(' + (x * 20) + 'px, ' + (y * 15) + 'px)';
  orb2.style.transform = 'translate(' + (x * -15) + 'px, ' + (y * -10) + 'px)';
  orb3.style.transform = 'translate(' + (x * 25) + 'px, ' + (y * 20) + 'px)';
  
  if (cakeWrapper) {
    cakeWrapper.style.transform = 'translateX(' + (x * 20) + 'px) translateY(' + (y * 12) + 'px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 8) + 'deg)';
    cakeWrapper.style.transition = 'transform 0.15s ease-out';
  }
});

// ===== SCROLL REVEAL (Intersection Observer) =====
const revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '-50px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(function(el) {
  revealObserver.observe(el);
});

// ===== MENU DATA & RENDERING =====
const menuItems = [
  { name: 'Chocolate Truffle', category: 'Cakes', price: '₹450', description: 'Rich Belgian chocolate layered cake with ganache', image: 'bakery/cake-chocolate.png' },
  { name: 'Red Velvet', category: 'Cakes', price: '₹500', description: 'Classic red velvet with cream cheese frosting', image: 'bakery/signature-1.png' },
  { name: 'Butterscotch', category: 'Cakes', price: '₹400', description: 'Caramel butterscotch crunch cake with praline', image: 'bakery/signature-1.png' },
  { name: 'Black Forest', category: 'Cakes', price: '₹380', description: 'Chocolate sponge with cherries and whipped cream', image: 'bakery/signature-2.png' },
  { name: 'Belgian Chocolate', category: 'Ice Creams', price: '₹120', description: 'Premium dark Belgian chocolate ice cream', image: 'bakery/icecream.png' },
  { name: 'Mango Sorbet', category: 'Ice Creams', price: '₹100', description: 'Refreshing Alphonso mango sorbet', image: 'bakery/icecream.png' },
  { name: 'Strawberry Swirl', category: 'Ice Creams', price: '₹110', description: 'Fresh strawberry ice cream with fruit bits', image: 'bakery/icecream.png' },
  { name: 'Vanilla Dream', category: 'Ice Creams', price: '₹90', description: 'Classic Madagascan vanilla bean ice cream', image: 'bakery/icecream.png' },
  { name: 'Margherita', category: 'Pizza', price: '₹250', description: 'Classic mozzarella, tomato sauce & fresh basil', image: 'bakery/pizza.png' },
  { name: 'Farm Fresh', category: 'Pizza', price: '₹300', description: 'Loaded with seasonal vegetables & herbs', image: 'bakery/pizza.png' },
  { name: 'Paneer Tikka', category: 'Pizza', price: '₹350', description: 'Tandoori paneer with spicy tikka sauce', image: 'bakery/pizza.png' },
  { name: 'Double Cheese', category: 'Pizza', price: '₹280', description: 'Double layer of mozzarella & cheddar blend', image: 'bakery/pizza.png' },
  { name: 'Classic Veg', category: 'Burgers', price: '₹150', description: 'Crispy veg patty with fresh lettuce & mayo', image: 'bakery/burger.png' },
  { name: 'Chicken Zinger', category: 'Burgers', price: '₹200', description: 'Spicy fried chicken fillet burger', image: 'bakery/burger.png' },
  { name: 'Paneer Royale', category: 'Burgers', price: '₹180', description: 'Grilled paneer patty with tandoori sauce', image: 'bakery/burger.png' },
  { name: 'Double Patty', category: 'Burgers', price: '₹220', description: 'Double stack burger with special sauce', image: 'bakery/burger.png' },
  { name: 'Aloo Patties', category: 'Patties', price: '₹40', description: 'Crispy golden potato patties with spices', image: 'bakery/patties.png' },
  { name: 'Chicken Patties', category: 'Patties', price: '₹60', description: 'Flaky pastry filled with spiced chicken', image: 'bakery/patties.png' },
  { name: 'Paneer Patties', category: 'Patties', price: '₹50', description: 'Buttery puff pastry with paneer filling', image: 'bakery/patties.png' },
  { name: 'Chocolate Patties', category: 'Patties', price: '₹45', description: 'Sweet chocolate-filled puff pastry', image: 'bakery/patties.png' },
  { name: 'Dark Truffle', category: 'Chocolates', price: '₹350', description: 'Handcrafted dark chocolate truffles', image: 'bakery/chocolates.png' },
  { name: 'Milk Chocolate Box', category: 'Chocolates', price: '₹250', description: 'Assorted milk chocolates in gift box', image: 'bakery/chocolates.png' },
  { name: 'Assorted Pack', category: 'Chocolates', price: '₹500', description: 'Premium collection of 12 artisan chocolates', image: 'bakery/chocolates.png' },
  { name: 'White Belgian', category: 'Chocolates', price: '₹400', description: 'Smooth white Belgian chocolate collection', image: 'bakery/chocolates.png' },
  { name: 'Whole Wheat', category: 'Bread', price: '₹50', description: 'Freshly baked 100% whole wheat bread', image: 'bakery/bread.png' },
  { name: 'Milk Bread', category: 'Bread', price: '₹40', description: 'Soft & fluffy milk bread loaf', image: 'bakery/bread.png' },
  { name: 'Multigrain', category: 'Bread', price: '₹60', description: 'Healthy multigrain bread with seeds', image: 'bakery/bread.png' },
  { name: 'Paav', category: 'Bread', price: '₹30/4pc', description: 'Soft dinner rolls perfect for any meal', image: 'bakery/bread.png' }
];

const menuGrid = document.getElementById('menuGrid');

function renderMenuItems(category) {
  const items = category === 'All' ? menuItems : menuItems.filter(function(i) { return i.category === category; });
  menuGrid.innerHTML = '';
  items.forEach(function(item, index) {
    const card = document.createElement('div');
    card.className = 'menu-card reveal-scale';
    card.style.transitionDelay = (index * 0.05) + 's';
    card.innerHTML = '<div class="menu-card-inner" onmousemove="handleCardTilt(event, this)" onmouseleave="resetCardTilt(this)">' +
      '<div class="menu-card-glare"></div>' +
      '<div class="menu-card-image">' +
        '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy">' +
        '<div class="menu-card-price">' + item.price + '</div>' +
      '</div>' +
      '<div class="menu-card-body">' +
        '<h3 class="font-playfair">' + item.name + '</h3>' +
        '<p>' + item.description + '</p>' +
        '<button class="menu-card-btn"><i data-lucide="shopping-bag" style="width:16px;height:16px;"></i> Add to Order</button>' +
      '</div>' +
    '</div>';
    menuGrid.appendChild(card);
  });
  // Re-observe new elements
  document.querySelectorAll('.menu-card.reveal-scale').forEach(function(el) {
    revealObserver.observe(el);
  });
  // Re-initialize lucide icons
  lucide.createIcons();
}

renderMenuItems('All');

// Menu category filter
document.getElementById('menuCategories').addEventListener('click', function(e) {
  if (e.target.classList.contains('menu-cat-btn')) {
    document.querySelectorAll('.menu-cat-btn').forEach(function(btn) { btn.classList.remove('active'); });
    e.target.classList.add('active');
    renderMenuItems(e.target.getAttribute('data-cat'));
  }
});

// 3D Card Tilt
function handleCardTilt(e, card) {
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  const rotateX = (y - 0.5) * -15;
  const rotateY = (x - 0.5) * 15;
  card.style.transform = 'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateZ(10px)';
  const glare = card.querySelector('.menu-card-glare');
  if (glare) {
    glare.style.background = 'radial-gradient(circle at ' + (x * 100) + '% ' + (y * 100) + '%, rgba(255,255,255,0.3) 0%, transparent 60%)';
  }
}

function resetCardTilt(card) {
  card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
  const glare = card.querySelector('.menu-card-glare');
  if (glare) {
    glare.style.background = 'none';
  }
}

// ===== TESTIMONIALS =====
const testimonials = [
  { name: 'Priya Sharma', role: 'Regular Customer', text: 'The best bakery in Jaipur! Their Chocolate Truffle cake is absolutely divine.', rating: 5, avatar: 'PS' },
  { name: 'Rajesh Gupta', role: 'Food Blogger', text: 'Jaipur Bakers stands out for its consistent quality. The Pink City Pastry is a must-try!', rating: 5, avatar: 'RG' },
  { name: 'Anita Joshi', role: 'Wedding Planner', text: 'We order wedding cakes from Jaipur Bakers for years. Their attention to detail is amazing.', rating: 5, avatar: 'AJ' },
  { name: 'Vikram Singh', role: 'Loyal Customer', text: '35 years of excellence! The quality has only gotten better. Best bread in the city.', rating: 5, avatar: 'VS' },
  { name: 'Meera Patel', role: 'Corporate Client', text: 'Presentation is impeccable and taste is always amazing. Highly recommended!', rating: 5, avatar: 'MP' }
];

let currentTestimonial = 0;
let testimonialPaused = false;

function updateTestimonial(index) {
  const t = testimonials[index];
  const textEl = document.getElementById('testimonialText');
  const avatarEl = document.getElementById('testimonialAvatar');
  const nameEl = document.getElementById('testimonialName');
  const roleEl = document.getElementById('testimonialRole');
  const starsEl = document.getElementById('testimonialStars');
  
  // Fade out
  const card = document.querySelector('.testimonial-card');
  card.style.opacity = '0';
  card.style.transform = 'translateX(60px)';
  
  setTimeout(function() {
    textEl.textContent = t.text;
    avatarEl.textContent = t.avatar;
    nameEl.textContent = t.name;
    roleEl.textContent = t.role;
    let starsHTML = '';
    for (let i = 0; i < 5; i++) {
      starsHTML += '<i data-lucide="star" class="star" style="width:16px;height:16px;fill:' + (i < t.rating ? '#FFD54F' : 'none') + ';color:' + (i < t.rating ? '#FFD54F' : 'gray') + ';"></i>';
    }
    starsEl.innerHTML = starsHTML;
    lucide.createIcons();
    
    card.style.transform = 'translateX(-60px)';
    setTimeout(function() {
      card.style.opacity = '1';
      card.style.transform = 'translateX(0)';
    }, 50);
  }, 200);
  
  // Update dots
  document.querySelectorAll('.testimonial-dot').forEach(function(dot, i) {
    if (i === index) {
      dot.classList.add('active');
      dot.style.width = '32px';
      dot.style.height = '12px';
      dot.style.background = '#FF6F61';
    } else {
      dot.classList.remove('active');
      dot.style.width = '12px';
      dot.style.height = '12px';
      dot.style.background = 'rgba(255,255,255,0.2)';
    }
  });
}

// Render dots
const dotsContainer = document.getElementById('testimonialDots');
testimonials.forEach(function(_, i) {
  const dot = document.createElement('button');
  dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', 'Testimonial ' + (i + 1));
  dot.onclick = function() { currentTestimonial = i; updateTestimonial(i); };
  dotsContainer.appendChild(dot);
});

// Add transition to testimonial card
document.querySelector('.testimonial-card').style.transition = 'opacity 0.4s, transform 0.4s';

updateTestimonial(0);

// Auto-advance
setInterval(function() {
  if (testimonialPaused) return;
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  updateTestimonial(currentTestimonial);
}, 4000);

// Pause on hover
document.getElementById('testimonialCarousel').addEventListener('mouseenter', function() { testimonialPaused = true; });
document.getElementById('testimonialCarousel').addEventListener('mouseleave', function() { testimonialPaused = false; });

// ===== GALLERY =====
const galleryImages = [
  { src: 'bakery/gallery-1.png', alt: 'Assorted pastries', span: 'span-2-col span-2-row' },
  { src: 'bakery/gallery-2.png', alt: 'Wedding cake', span: '' },
  { src: 'bakery/gallery-3.png', alt: 'Bakery kitchen', span: '' },
  { src: 'bakery/pizza.png', alt: 'Fresh pizza', span: 'span-2-row' },
  { src: 'bakery/burger.png', alt: 'Gourmet burgers', span: '' },
  { src: 'bakery/hero-3d-cake.png', alt: 'Signature cake', span: 'span-2-col' }
];

const galleryGrid = document.getElementById('galleryGrid');
galleryImages.forEach(function(img, i) {
  const item = document.createElement('div');
  item.className = 'gallery-item reveal-scale ' + img.span;
  item.style.transitionDelay = (i * 0.1) + 's';
  item.innerHTML = '<img src="' + img.src + '" alt="' + img.alt + '" loading="lazy">' +
    '<div class="hover-overlay"><div class="hover-icon"><div class="hover-icon-inner"><i data-lucide="eye" style="width:24px;height:24px;"></i></div></div></div>';
  item.onclick = function() { openLightbox(img.src); };
  galleryGrid.appendChild(item);
  revealObserver.observe(item);
});

function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
});

// ===== CONTACT FORM =====
function handleFormSubmit(e) {
  e.preventDefault();
  let valid = true;
  
  const name = document.getElementById('formName').value.trim();
  const phone = document.getElementById('formPhone').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const item = document.getElementById('formItem').value;
  
  document.getElementById('errorName').textContent = '';
  document.getElementById('errorPhone').textContent = '';
  document.getElementById('errorEmail').textContent = '';
  document.getElementById('errorItem').textContent = '';
  
  if (!name) { document.getElementById('errorName').textContent = 'Name is required'; valid = false; }
  if (!phone) { document.getElementById('errorPhone').textContent = 'Phone is required'; valid = false; }
  else if (!/^\d{10}$/.test(phone)) { document.getElementById('errorPhone').textContent = 'Enter valid 10-digit number'; valid = false; }
  if (!email) { document.getElementById('errorEmail').textContent = 'Email is required'; valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('errorEmail').textContent = 'Enter valid email'; valid = false; }
  if (!item) { document.getElementById('errorItem').textContent = 'Select an item'; valid = false; }
  
  if (!valid) return;
  
  const submitBtn = document.getElementById('formSubmit');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner"></span> Placing...';
  
  setTimeout(function() {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i data-lucide="send" style="width:20px;height:20px;"></i> Place Order';
    lucide.createIcons();
    
    document.getElementById('formName').value = '';
    document.getElementById('formPhone').value = '';
    document.getElementById('formEmail').value = '';
    document.getElementById('formItem').value = '';
    document.getElementById('formMessage').value = '';
    
    showToast('🎉 Order Placed!', 'Thank you ' + name + '! We\'ll contact you at ' + phone + '.');
  }, 1000);
}

function showToast(title, message) {
  const toast = document.getElementById('toast');
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 4000);
}

// Clear errors on input
['formName','formPhone','formEmail','formItem','formMessage'].forEach(function(id) {
  document.getElementById(id).addEventListener('input', function() {
    const errorId = 'error' + id.charAt(4).toUpperCase() + id.slice(5);
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = '';
  });
});
