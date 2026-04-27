// Global State
let isAdmin = false;
let galleryFiles = [];
let datesheetFiles = [];
let syllabusFiles = [];
let particles = [];
let animationId;

// 3D Particle System
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = '#00d4ff';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        });
        
        animationId = requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// 3D Cursor
document.addEventListener('mousemove', (e) => {
    const trail = document.querySelector('.cursor-trail');
    const glow = document.querySelector('.cursor-glow');
    
    gsap.to(trail, { duration: 0.2, left: e.clientX + 'px', top: e.clientY + 'px' });
    gsap.to(glow, { duration: 0.3, left: e.clientX + 15 + 'px', top: e.clientY + 15 + 'px' });
});

// Loader
window.addEventListener('load', () => {
    gsap.to('#loader', { opacity: 0, duration: 1, delay: 3, onComplete: () => {
        document.getElementById('loader').style.display = 'none';
    }});
});

// Smooth Scrolling & Navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 25, 47, 0.98)';
        navbar.style.backdropFilter = 'blur(30px)';
    } else {
        navbar.style.background = 'rgba(10, 25, 47, 0.9)';
    }
});

// Section Animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            gsap.fromTo(entry.target, 
                { opacity: 0, y: 80 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
            );
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.section, .admission-card-3d, .stat-card').forEach(el => {
    observer.observe(el);
});

// Mobile Menu
document.querySelector('.mobile-menu').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Admin Functions
function openAdmin() {
    document.getElementById('adminModal').style.display = 'flex';
}

function principalLogin() {
    const user = document.getElementById('adminUser').value;
    const pass = document.getElementById('adminPass').value;
    
    if (user === 'principal' && pass === '123') {
        isAdmin = true;
        document.getElementById('adminModal').style.display = 'none';
        document.getElementById('adminPanel').classList.add('active');
        console.log('✅ Principal logged in successfully!');
    } else {
        alert('❌ Invalid credentials!\n👑 Username: principal\n🔑 Password: 123');
    }
}

function logoutAdmin() {
    isAdmin = false;
    document.getElementById('adminPanel').classList.remove('active');
}

// Admin Tab Switching
document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab + '-tab').classList.add('active');
    });
});

// Admin Upload Functions
function uploadAdminGallery() {
    const files = document.getElementById('adminGalleryUpload').files;
    if (files.length === 0) return alert('Please select images');
    
    const container = document.getElementById('adminGallery');
    container.innerHTML = '';
    
    Array.from(files).forEach((file, i) => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const div = document.createElement('div');
                div.className = 'gallery-item';
                div.innerHTML = `<img src="${e.target.result}" alt="Gallery ${i+1}">`;
                div.onclick = () => div.classList.toggle('fullscreen');
                container.appendChild(div);
            };
            reader.readAsDataURL(file);
        }
    });
    alert(`✅ ${files.length} images uploaded!`);
}

function uploadAdminDatesheet() {
    const file = document.getElementById('adminDatesheetUpload').files[0];
    if (!file) return alert('Please select PDF');
    
    const container = document.getElementById('adminDatesheet');
    const div = document.createElement('div');
    div.className = 'file-item';
    div.innerHTML = `
        <i class="fas fa-file-pdf"></i>
        <p>${file.name}</p>
        <a href="${URL.createObjectURL(file)}" download>📥 Download</a>
    `;
    container.innerHTML = '';
    container.appendChild(div);
    alert('✅ Date sheet uploaded!');
}

function uploadAdminSyllabus() {
    const files = document.getElementById('adminSyllabusUpload').files;
    if (files.length === 0) return alert('Please select PDFs');
    
    const container = document.getElementById('adminSyllabus');
    container.innerHTML = '';
    
    Array.from(files).forEach((file, i) => {
        const div = document.createElement('div');
        div.className = 'file-item';
        div.innerHTML = `
            <i class="fas fa-file-pdf"></i>
            <p>Syllabus ${i+1}</p>
            <a href="${URL.createObjectURL(file)}" download>📥 Download</a>
        `;
        container.appendChild(div);
    });
    alert(`✅ ${files.length} syllabus files uploaded!`);
}

// Gallery Input Listeners
document.getElementById('galleryInput').addEventListener('change', (e) => {
    if (!isAdmin) return;
    uploadAdminGalleryFromInput(e.target.files);
});

document.getElementById('datesheetInput').addEventListener('change', (e) => {
    if (!isAdmin) return;
    uploadAdminDatesheetFromInput(e.target.files[0]);
});

document.getElementById('syllabusInput').addEventListener('change', (e) => {
    if (!isAdmin) return;
    uploadAdminSyllabusFromInput(e.target.files);
});

function uploadAdminGalleryFromInput(files) {
    const container = document.getElementById('adminGallery');
    Array.from(files).slice(0, 12).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `<img src="${e.target.result}">`;
            container.appendChild(div);
        };
        reader.readAsDataURL(file);
    });
}

function uploadAdminDatesheetFromInput(file) {
    const container = document.getElementById('adminDatesheet');
    const div = document.createElement('div');
    div.className = 'file-item';
    div.innerHTML = `<a href="${URL.createObjectURL(file)}" download class="pdf-link">${file.name}</a>`;
    container.appendChild(div);
}

function uploadAdminSyllabusFromInput(files) {
    const container = document.getElementById('adminSyllabus');
    Array.from(files).forEach(file => {
        const div = document.createElement('div');
        div.className = 'file-item';
        div.innerHTML = `<a href="${URL.createObjectURL(file)}" download class="pdf-link">${file.name}</a>`;
        container.appendChild(div);
    });
}

// GSAP (CDN fallback)
const gsapScript = document.createElement('script');
gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
document.head.appendChild(gsapScript);

// Window Resize
window.addEventListener('resize', () => {
    const canvas = document.getElementById('particles');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    
    // Add gallery CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        .gallery-item, .file-item {
            background: rgba(255,255,255,0.1);
            border-radius: 20px;
            padding: 1.5rem;
            margin: 1rem 0;
            border: 1px solid rgba(255,255,255,0.2);
            transition: all 0.3s ease;
            cursor: pointer;
        }
        .gallery-item img {
            width: 100%;
            height: 250px;
            object-fit: cover;
            border-radius: 15px;
        }
        .gallery-item.fullscreen {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(1.2);
            z-index: 3000;
            width: 90vw;
            height: 90vh;
            background: rgba(0,0,0,0.9);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .gallery-item.fullscreen img {
            max-width: 100%;
            max-height: 100%;
            border-radius: 10px;
        }
        .pdf-link {
            color: var(--lime);
            text-decoration: none;
            font-weight: 600;
            padding: 1rem 2rem;
            border-radius: 25px;
            border: 2px solid var(--lime);
            display: inline-block;
            transition: all 0.3s ease;
        }
        .pdf-link:hover {
            background: var(--lime);
            color: #000;
            transform: scale(1.05);
        }
    `;
    document.head.appendChild(style);
});