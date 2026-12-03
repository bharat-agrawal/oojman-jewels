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

const imageInput = document.getElementById('requirement-image');
const imagePreviews = document.getElementById('requirement-image-previews');

if (imageInput && imagePreviews) {
    const previewUrls = [];

    const renderImagePreviews = () => {
        previewUrls.forEach(url => URL.revokeObjectURL(url));
        previewUrls.length = 0;
        imagePreviews.replaceChildren();

        Array.from(imageInput.files).forEach((file, index) => {
            const previewUrl = URL.createObjectURL(file);
            previewUrls.push(previewUrl);

            const item = document.createElement('div');
            item.className = 'image-preview-item';

            const image = document.createElement('img');
            image.src = previewUrl;
            image.alt = file.name;

            const removeButton = document.createElement('button');
            removeButton.type = 'button';
            removeButton.className = 'image-preview-remove';
            removeButton.setAttribute('aria-label', `Remove ${file.name}`);
            removeButton.textContent = '\u00d7';
            removeButton.addEventListener('click', () => {
                const files = Array.from(imageInput.files);
                files.splice(index, 1);
                const updatedFiles = new DataTransfer();
                files.forEach(selectedFile => updatedFiles.items.add(selectedFile));
                imageInput.files = updatedFiles.files;
                renderImagePreviews();
            });

            item.append(image, removeButton);
            imagePreviews.append(item);
        });
    };

    imageInput.addEventListener('change', renderImagePreviews);
}