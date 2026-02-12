// ===== Hero Section =====
function renderHero() {
    const hero = document.getElementById('hero');
    hero.innerHTML = `
        <div class="relative min-h-screen flex items-center justify-center overflow-hidden">
            <!-- Background Image -->
            <div class="absolute inset-0 hero-bg" style="background-image: url('https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=1920&q=80');">
            </div>

            <!-- Gradient Overlays -->
            <div class="absolute inset-0 bg-gradient-to-b from-dragon-black/70 via-dragon-black/50 to-dragon-black"></div>
            <div class="absolute inset-0 bg-gradient-to-r from-dragon-black/80 via-transparent to-dragon-black/80"></div>

            <!-- Red accent top -->
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-dragon-red to-transparent"></div>

            <!-- Content -->
            <div class="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
                <!-- Subtitle -->
                <p class="text-dragon-red font-heading text-sm sm:text-base tracking-[0.3em] mb-4 reveal" data-i18n="hero_subtitle">
                    ${t('hero_subtitle')}
                </p>

                <!-- Main Title -->
                <h1 class="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-none mb-6 reveal" style="animation-delay: 0.2s;">
                    <span class="block text-white" data-i18n="hero_title_1">${t('hero_title_1')}</span>
                    <span class="block text-transparent bg-clip-text bg-gradient-to-r from-dragon-red to-dragon-red-glow" data-i18n="hero_title_2">${t('hero_title_2')}</span>
                </h1>

                <!-- Description -->
                <p class="text-dragon-gray text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed reveal" data-i18n="hero_desc" style="animation-delay: 0.4s;">
                    ${t('hero_desc')}
                </p>

                <!-- CTAs -->
                <div class="flex flex-col sm:flex-row items-center justify-center gap-4 reveal" style="animation-delay: 0.6s;">
                    <a href="#courses" class="group relative px-8 py-4 bg-gradient-to-r from-dragon-red to-dragon-red-dark text-white font-heading text-sm uppercase tracking-widest rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-dragon-red/30 red-glow">
                        <span class="relative z-10" data-i18n="hero_cta">${t('hero_cta')}</span>
                        <div class="absolute inset-0 bg-gradient-to-r from-dragon-red-dark to-dragon-red opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </a>
                    <a href="#about" class="px-8 py-4 border border-dragon-gray-dark text-white font-heading text-sm uppercase tracking-widest rounded-lg hover:border-dragon-red hover:text-dragon-red transition-all duration-300" data-i18n="hero_explore">
                        ${t('hero_explore')}
                    </a>
                </div>
            </div>

            <!-- Scroll Indicator -->
            <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <div class="w-6 h-10 border-2 border-dragon-gray-dark rounded-full flex items-start justify-center p-1.5">
                    <div class="w-1.5 h-3 bg-dragon-red rounded-full animate-scroll-down"></div>
                </div>
            </div>

            <!-- Decorative elements -->
            <div class="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-dragon-black to-transparent"></div>
            <div class="absolute top-1/4 left-8 w-20 h-20 border border-dragon-red/10 rounded-full floating hidden lg:block"></div>
            <div class="absolute bottom-1/3 right-12 w-16 h-16 border border-dragon-blue/10 rounded-full floating hidden lg:block" style="animation-delay: 2s;"></div>
        </div>
    `;
}
