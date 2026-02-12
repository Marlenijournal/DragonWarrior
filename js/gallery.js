// ===== Gallery Section =====
function renderGallery() {
    const gallery = document.getElementById('gallery');

    const galleryImages = [
        { src: './img/gallery1.jpg', alt: 'Training session', span: 'md:col-span-2 md:row-span-2' },
        { src: './img/gallery2.jpg', alt: 'Muay Thai practice', span: '' },
        { src: './img/gallery3.jpg', alt: 'Gym', span: '' },
        { src: './img/gallery4.jpg', alt: 'Muay Thai', span: '' },
        { src: './img/gallery5.jpg', alt: 'Group', span: '' },
        { src: './img/gallery6.jpg', alt: 'Sparring', span: 'md:col-span-2' },
        { src: './img/gallery8.jpg', alt: 'penghargaan', span: '' },
        { src: './img/gallery9.jpg', alt: 'Coach training', span: '' },
    ];

    const imagesHTML = galleryImages.map((img, i) => `
        <div class="gallery-item ${img.span} rounded-xl overflow-hidden cursor-pointer reveal" style="animation-delay: ${i * 0.1}s;" onclick="openLightbox('${img.src.replace('w=600', 'w=1200')}')">
            <img src="${img.src}" alt="${img.alt}" class="w-full h-full object-cover ${img.span.includes('row-span-2') ? 'min-h-[300px] md:min-h-full' : 'min-h-[200px] sm:min-h-[250px]'}" loading="lazy">
            <div class="gallery-overlay">
                <div class="text-white text-center">
                    <i class="fas fa-expand text-3xl mb-2"></i>
                </div>
            </div>
        </div>
    `).join('');

    gallery.innerHTML = `
        <div class="relative py-24 sm:py-32 overflow-hidden">
            <!-- Background -->
            <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-dragon-red/3 rounded-full blur-3xl"></div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Section Header -->
                <div class="text-center mb-16 reveal">
                    <span class="text-dragon-red font-heading text-sm tracking-[0.3em] block mb-3" data-i18n="gallery_label">${t('gallery_label')}</span>
                    <h2 class="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                        <span class="text-white" data-i18n="gallery_title_1">${t('gallery_title_1')}</span>
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-dragon-red to-dragon-blue-light" data-i18n="gallery_title_2"> ${t('gallery_title_2')}</span>
                    </h2>
                    <div class="section-divider mx-auto mt-6"></div>
                </div>

                <!-- Gallery Grid -->
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[250px]">
                    ${imagesHTML}
                </div>
            </div>
        </div>
    `;
}

// Lightbox functions
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = src;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
}
