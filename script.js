const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (body.getAttribute('data-theme') === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}
updateThemeIcon();
themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
});
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
function updateActiveNavLink() {
    let current = '';
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}
window.addEventListener('scroll', updateActiveNavLink);
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = body.getAttribute('data-theme') === 'dark' 
            ? 'rgba(17, 24, 39, 0.95)' 
            : 'rgba(255, 255, 255, 0.95)';
    } else {
        header.style.background = body.getAttribute('data-theme') === 'dark' 
            ? 'rgba(17, 24, 39, 0.8)' 
            : 'rgba(255, 255, 255, 0.8)';
    }
});
c/* ============================
   CERTIFICATE MODAL
============================ */

const certificates = {
    cert1: {
        pdf: "certifications/cert1.pdf"
    },

    cert2: {
        pdf: "certifications/cert2.pdf"
    },

    cert3: {
        pdf: "certifications/cert3.pdf"
    },

    cert4: {
        pdf: "certifications/cert4.pdf"
    },

    cert5: {
        pdf: "certifications/cert5.pdf"
    },

    cert6: {
        pdf: "certifications/cert6.pdf"
    },

    cert7: {
        pdf: "certifications/cert7.pdf"
    },
};


function openCertificateModal(certId) {
    const modal = document.getElementById("certificateModal");
    const frame = document.getElementById("certificateFrame");
    const downloadBtn = document.getElementById("downloadCertificate");

    if (!certificates[certId]) {
        alert("Certificate not found!");
        return;
    }

    frame.src = certificates[certId].pdf;
    downloadBtn.href = certificates[certId].pdf;

    modal.style.display = "flex";
}

function closeCertificateModal() {

    document.getElementById("certificateModal").style.display = "none";

    document.getElementById("certificateFrame").src = "";

}

window.onclick = function (event) {

    const modal = document.getElementById("certificateModal");

    if (event.target === modal) {

        closeCertificateModal();

    }
};
function downloadResume() {
        window.location.href = "Resume/RESUME.pdf";
    }

    function previewResume() {
        window.open("Resume/RESUME.pdf", "_blank");
    };
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    alert(`Thank you ${name}! Your message has been sent. I'll get back to you soon.`);
    contactForm.reset();
});
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);
document.querySelectorAll('.skill-category, .project-card, .education-item, .certificate-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});
document.querySelectorAll('.skill-icon').forEach(img => {
    img.addEventListener('error', function() {
        const skillName = this.alt;
        const fallback = document.createElement('div');
        fallback.className = 'skill-fallback';
        fallback.textContent = skillName.charAt(0);
        fallback.title = skillName;
        this.parentNode.replaceChild(fallback, this);
    });
});
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
const revealElements = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => {
    revealObserver.observe(el);
});