// MANEJO DE LOS DOS CARRUSELES INTERACTIVOS (PROMOS Y AMBIENTE)
const carousels = {
    'promo-carousel': { currentIndex: 0, interval: null },
    'ambiance-carousel': { currentIndex: 0, interval: null }
};

function initCarousels() {
    for (let id in carousels) {
        startAutoPlay(id);
    }
}

function updateCarouselDOM(id) {
    const carouselEl = document.getElementById(id);
    if (!carouselEl) return;
    const track = carouselEl.querySelector('.carousel-track');
    const dots = carouselEl.querySelectorAll('.carousel-indicators .dot');
    const index = carousels[id].currentIndex;

    if (track) {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    dots.forEach((dot, idx) => {
        if (idx === index) dot.classList.add('active');
        else dot.classList.remove('active');
    });
}

function moveSlide(id, direction) {
    stopAutoPlay(id);
    const carouselEl = document.getElementById(id);
    if (!carouselEl) return;
    const slides = carouselEl.querySelectorAll('.carousel-slide');
    let index = carousels[id].currentIndex + direction;

    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;

    carousels[id].currentIndex = index;
    updateCarouselDOM(id);
    startAutoPlay(id);
}

function setSlide(id, index) {
    stopAutoPlay(id);
    carousels[id].currentIndex = index;
    updateCarouselDOM(id);
    startAutoPlay(id);
}

function startAutoPlay(id) {
    const carouselEl = document.getElementById(id);
    if (!carouselEl) return;
    carousels[id].interval = setInterval(() => {
        const slides = carouselEl.querySelectorAll('.carousel-slide');
        carousels[id].currentIndex = (carousels[id].currentIndex + 1) % slides.length;
        updateCarouselDOM(id);
    }, 4000);
}

function stopAutoPlay(id) {
    if (carousels[id].interval) {
        clearInterval(carousels[id].interval);
    }
}

// INTERACCIÓN DE DESGLOSE EN PLATILLOS DESTACADOS
function toggleDish(cardElement) {
    if (cardElement.classList.contains('expanded')) {
        cardElement.classList.remove('expanded');
    } else {
        document.querySelectorAll('.dish-card').forEach(card => card.classList.remove('expanded'));
        cardElement.classList.add('expanded');
    }
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    initCarousels();
});
