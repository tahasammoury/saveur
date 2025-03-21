// Menu data
const menuData = {
    starters: [
        {
            name: "Truffle Arancini",
            description: "Crispy risotto balls with black truffle and mozzarella",
            price: 14.95,
            image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Chef's Choice"
        },
        {
            name: "Seared Scallops",
            description: "Pan-seared scallops with cauliflower purée and pancetta",
            price: 18.95,
            image: "https://images.unsplash.com/photo-1599021456807-25db0f974333?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Burrata Salad",
            description: "Creamy burrata with heirloom tomatoes, basil, and aged balsamic",
            price: 16.95,
            image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    mains: [
        {
            name: "Filet Mignon",
            description: "8oz grass-fed beef with truffle mashed potatoes and seasonal vegetables",
            price: 42.95,
            image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Chef's Choice"
        },
        {
            name: "Herb-Crusted Salmon",
            description: "Wild-caught salmon with herb crust, lemon beurre blanc, and asparagus",
            price: 34.95,
            image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Wild Mushroom Risotto",
            description: "Creamy Arborio rice with wild mushrooms, truffle oil, and parmesan",
            price: 28.95,
            image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    desserts: [
        {
            name: "Chocolate Soufflé",
            description: "Warm chocolate soufflé with vanilla bean ice cream",
            price: 12.95,
            image: "https://images.unsplash.com/photo-1511911063855-2bf39afa5b2e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Chef's Choice"
        },
        {
            name: "Crème Brûlée",
            description: "Classic vanilla bean crème brûlée with caramelized sugar",
            price: 10.95,
            image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Berry Panna Cotta",
            description: "Silky vanilla panna cotta with seasonal berries and mint",
            price: 11.95,
            image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ],
    drinks: [
        {
            name: "Signature Martini",
            description: "House-infused vodka with elderflower and lemon",
            price: 14.95,
            image: "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            badge: "Signature"
        },
        {
            name: "Aged Negroni",
            description: "Barrel-aged gin, Campari, and sweet vermouth",
            price: 15.95,
            image: "https://images.unsplash.com/photo-1527761939622-933c1e30526a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        },
        {
            name: "Wine Selection",
            description: "Curated selection of fine wines from around the world",
            price: 12.95,
            image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
        }
    ]
};

// DOM Elements
const menuItemsContainer = document.querySelector('.menu-items');
const menuTabs = document.querySelectorAll('.menu-tab');
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('galleryModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.querySelector('.close-modal');
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const scrollTopBtn = document.getElementById('scrollTop');
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');
const yearElement = document.getElementById('year');

// Set current year in footer
yearElement.textContent = new Date().getFullYear();

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Display default menu category (starters)
    displayMenuItems('starters');
    
    // Set animation delays for hero content
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el, index) => {
        el.style.setProperty('--delay', index);
    });
});

// Menu tabs functionality
menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        menuTabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        tab.classList.add('active');
        
        // Get category from data attribute
        const category = tab.getAttribute('data-category');
        
        // Display menu items for that category
        displayMenuItems(category);
    });
});

// Display menu items
function displayMenuItems(category) {
    // Clear the container
    menuItemsContainer.innerHTML = '';
    
    // Get items for the selected category
    const items = menuData[category];
    
    // Create HTML for each item
    items.forEach(item => {
        const menuItemHTML = `
            <div class="menu-item">
                <div class="menu-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="menu-item-content">
                    <div class="menu-item-header">
                        <h3 class="menu-item-name">${item.name}</h3>
                        <span class="menu-item-price">$${item.price}</span>
                    </div>
                    <p class="menu-item-description">${item.description}</p>
                    ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ''}
                </div>
            </div>
        `;
        
        menuItemsContainer.innerHTML += menuItemHTML;
    });
}

// Gallery modal functionality
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        modalImg.src = imgSrc;
        modal.style.display = 'block';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside the image
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Testimonial slider functionality
let slideIndex = 0;

function showSlide(n) {
    // Reset slide index if out of bounds
    if (n >= testimonialSlides.length) slideIndex = 0;
    if (n < 0) slideIndex = testimonialSlides.length - 1;
    
    // Hide all slides
    testimonialSlides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show the current slide and activate corresponding dot
    testimonialSlides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

// Next/previous controls
prevBtn.addEventListener('click', () => {
    showSlide(--slideIndex);
});

nextBtn.addEventListener('click', () => {
    showSlide(++slideIndex);
});

// Dot controls
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const slideNum = parseInt(dot.getAttribute('data-slide'));
        slideIndex = slideNum;
        showSlide(slideIndex);
    });
});

// Initialize first slide
showSlide(slideIndex);

// Scroll to top functionality
window.addEventListener('scroll', () => {
    // Show/hide scroll to top button
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
    
    // Change navbar background on scroll
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a nav link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});