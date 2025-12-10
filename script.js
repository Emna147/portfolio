// Enhanced Typewriter Effect with Syntax Highlighting
function typeWriterWithSyntax(element, text, speed = 100, callback) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            const char = text.charAt(i);
            
            // Apply syntax highlighting
            if (text.substring(i, i + 4) === '<') {
                element.innerHTML += '<span class="bracket">&lt;</span>';
            } else if (text.substring(i, i + 4) === '>') {
                element.innerHTML += '<span class="bracket">&gt;</span>';
            } else if (text.substring(i, i + 6) === 'design') {
                element.innerHTML += '<span class="highlight">design</span>';
                i += 5;
            } else if (text.substring(i, i + 7) === 'develop') {
                element.innerHTML += '<span class="highlight">develop</span>';
                i += 6;
            } else if (text.substring(i, i + 4) === 'Emna') {
                element.innerHTML += '<span class="highlight">Emna</span>';
                i += 3;
            } else if (char === '✏' || char === '💻') {
                element.innerHTML += '<span class="icon-inline">' + text.charAt(i) + text.charAt(i + 1) + '</span>';
                i += 1;
            } else {
                element.innerHTML += char;
            }
            
            i++;
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    
    setTimeout(type, 500);
}

// Loading
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    
    setTimeout(() => {
        if (loader) {
            loader.classList.add('hide');
        }
        setTimeout(() => {
            showCookie();
        }, 800);
    }, 2000);
    
    // Start sequential typewriter after loading completes
    setTimeout(() => {
        const line1 = document.querySelector('.typed-line-1');
        const line2 = document.querySelector('.typed-line-2');
        const cursor1 = document.querySelector('.cursor-1');
        const cursor2 = document.querySelector('.cursor-2');
        const codeWindow = document.querySelector('.code-window');
        
        if (line1 && line2) {
            // Type line 1
            typeWriterWithSyntax(line1, '< Hi, I\'m Emna ! >', 80, () => {
                // Hide cursor 1
                if (cursor1) cursor1.style.display = 'none';
                
                // Elevate the code window after first line
                if (codeWindow) {
                    setTimeout(() => {
                        codeWindow.classList.add('elevated');
                    }, 300);
                }
                
                // Show cursor 2 and type line 2
                if (cursor2) cursor2.style.display = 'inline-block';
                
                typeWriterWithSyntax(line2, '< Mobile Developer & AI Engineer >', 80, () => {
                    // Hide cursor 2
                    if (cursor2) {
                        setTimeout(() => {
                            cursor2.style.display = 'none';
                        }, 1000);
                    }
                });
            });
        }
    }, 1800);
});

// Cookie
function showCookie() {
    const cookie = document.getElementById('cookie');
    const accept = document.getElementById('accept');
    const decline = document.getElementById('decline');

    if (!localStorage.getItem('cookies')) {
        setTimeout(() => cookie.classList.add('show'), 2000);
    }

    accept.onclick = () => {
        localStorage.setItem('cookies', '1');
        cookie.classList.remove('show');
    };

    decline.onclick = () => {
        cookie.classList.remove('show');
    };
}

// Form (handled in contact panel section)

// Work button
document.querySelector('.work-btn')?.addEventListener('click', () => {
    const sections = document.querySelectorAll('section');
    sections[sections.length - 1].scrollIntoView({ behavior: 'smooth' });
});

console.log('Portfolio loaded 🚀');

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Smooth Scroll Navigation
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

// Update nav active state on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Nav CTA Button handled in Contact Panel Toggle below

// Scroll-in Animation for Project Cards
const observeProjects = () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    if (!projectCards.length) return;
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Optional: unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    projectCards.forEach(card => {
        observer.observe(card);
    });
};

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeProjects);
} else {
    observeProjects();
}

// Contact Panel Toggle
const workBtn = document.getElementById('workBtn');
const navCtaBtnPanel = document.getElementById('navCtaBtn');
const contactPanel = document.getElementById('contactPanel');
const returnBtn = document.getElementById('returnBtn');
const panelOverlay = document.getElementById('panelOverlay');

function openContactPanel() {
    if (contactPanel) {
        contactPanel.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeContactPanel() {
    if (contactPanel) {
        contactPanel.classList.remove('active');
        document.body.style.overflow = '';
    }
}

if (workBtn) {
    workBtn.addEventListener('click', openContactPanel);
}

if (navCtaBtnPanel) {
    navCtaBtnPanel.addEventListener('click', openContactPanel);
}

if (returnBtn) {
    returnBtn.addEventListener('click', closeContactPanel);
}

if (panelOverlay) {
    panelOverlay.addEventListener('click', closeContactPanel);
}

// Close panel on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactPanel && contactPanel.classList.contains('active')) {
        closeContactPanel();
    }
});

// Contact form in panel
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thanks for reaching out! I\'ll get back to you soon.');
        contactForm.reset();
        closeContactPanel();
    });
}

// Mouse Parallax Effect for Logos
let mouseX = 0, mouseY = 0;
const logos = document.querySelectorAll('.tech-logo');

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    
    logos.forEach(logo => {
        const speed = parseFloat(logo.getAttribute('data-speed')) || 0.5;
        const x = (mouseX - 0.5) * 50 * speed;
        const y = (mouseY - 0.5) * 50 * speed;
        
        logo.style.transform = `translate(${x}px, ${y}px)`;
    });
});
