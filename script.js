document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150; // trigger point

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    // Initial check on load
    revealOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);

    // 2. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adjust for sticky header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Navbar Background Effect on Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 4. Mouse move effect for background glows
    const glows = document.querySelectorAll('.glow');
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        glows[0].style.transform = `translate(${x * 50}px, ${y * 50}px)`;
        glows[1].style.transform = `translate(-${x * 50}px, -${y * 50}px)`;
    });
});

// Modal Album Logic
const projectImages = {
    'vetmonitor': [], 
    'recinto': ['assets/index.png', 'assets/Dashboard.png', 'assets/perfil.png'],
    'webfinancas': ['assets/principal_loja.png', 'assets/venda.png', 'assets/historico_venda.png'],
    'landingpages': []
};

let currentProject = '';
let currentImageIndex = 0;

function openModal(projectId) {
    currentProject = projectId;
    currentImageIndex = 0;
    
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const emptyAlbumMsg = document.getElementById('emptyAlbumMsg');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const images = projectImages[projectId];
    
    modal.classList.add('active');
    
    if (!images || images.length === 0) {
        modalImg.style.display = 'none';
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        document.getElementById('modalIndicators').innerHTML = '';
        emptyAlbumMsg.style.display = 'flex';
    } else {
        emptyAlbumMsg.style.display = 'none';
        modalImg.style.display = 'block';
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';
        updateModalImage();
    }
}

function closeModal() {
    document.getElementById('imageModal').classList.remove('active');
}

function changeImage(step) {
    const images = projectImages[currentProject];
    if (!images || images.length === 0) return;
    
    currentImageIndex += step;
    
    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    } else if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    }
    
    updateModalImage();
}

function updateModalImage() {
    const images = projectImages[currentProject];
    const modalImg = document.getElementById('modalImg');
    const modalIndicators = document.getElementById('modalIndicators');
    
    modalImg.src = images[currentImageIndex];
    
    modalIndicators.innerHTML = '';
    images.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('indicator');
        if (index === currentImageIndex) dot.classList.add('active');
        dot.onclick = () => {
            currentImageIndex = index;
            updateModalImage();
        };
        modalIndicators.appendChild(dot);
    });
}
