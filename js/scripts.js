const navigation = document.querySelector('nav');
const navigationToggle = document.querySelector('.nav-toggle');

if (navigation && navigationToggle) {
    const closeNavigation = () => {
        navigation.classList.remove('nav-open');
        navigationToggle.setAttribute('aria-expanded', 'false');
        navigationToggle.setAttribute('aria-label', 'Open navigation menu');
    };

    navigationToggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('nav-open');
        navigationToggle.setAttribute('aria-expanded', String(isOpen));
        navigationToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navigation.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeNavigation);
    });

    document.addEventListener('click', event => {
        if (!navigation.contains(event.target)) closeNavigation();
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeNavigation();
    });
}

const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = -100, my = -100, rx = -100, ry = -100;
document.addEventListener('mousemove', event => {
    mx = event.clientX;
    my = event.clientY;
});
(function animCursor() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
})();