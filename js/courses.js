// ===== Courses Section =====
function renderCourses() {
    const courses = document.getElementById('courses');

    const courseData = [
        {
            id: 'muaythai',
            image: './img/muaythai.jpg',
            icon: 'fa-hand-fist',
            color: 'dragon-red',
        },
        {
            id: 'boxing',
            image: './img/boxing.jpg',
            icon: 'fa-hand-back-fist',
            color: 'dragon-blue-light',
        },
        {
            id: 'jiujitsu',
            image: './img/jiujitsu.jpg',
            icon: 'fa-yin-yang',
            color: 'dragon-red',
        },
        {
            id: 'judo',
            image: './img/judo.jpg',
            icon: 'fa-person-falling',
            color: 'dragon-blue-light',
        },
        {
            id: 'kravmaga',
            image: './img/kravmaga.jpg',
            icon: 'fa-shield',
            color: 'dragon-red',
        },
    ];

    const cardsHTML = courseData.map((course, index) => {
        const isEven = index % 2 !== 0;
        const imgReveal = isEven ? 'reveal-right' : 'reveal-left';
        const textReveal = isEven ? 'reveal-left' : 'reveal-right';

        const imageBlock = `
            <div class="${imgReveal} lg:col-span-1">
                <div class="relative rounded-2xl overflow-hidden course-card group cursor-pointer">
                    <img src="${course.image}" alt="${t(course.id + '_title')}" class="course-img w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-dragon-black/80 via-dragon-black/20 to-transparent"></div>
                    
                    <!-- Icon Badge -->
                    <div class="absolute top-4 left-4 w-12 h-12 bg-${course.color}/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-${course.color}/30">
                        <i class="fas ${course.icon} text-${course.color} text-xl"></i>
                    </div>

                    <!-- Bottom label -->
                    <div class="absolute bottom-4 left-4 right-4">
                        <h3 class="font-heading text-2xl font-bold text-white" data-i18n="${course.id}_title">${t(course.id + '_title')}</h3>
                    </div>
                </div>
            </div>
        `;

        const textBlock = `
            <div class="${textReveal} lg:col-span-1 flex items-center">
                <div class="w-full p-6 sm:p-8 bg-dragon-black-card border border-dragon-gray-dark/20 rounded-2xl hover:border-${course.color}/30 transition-all duration-500">
                    <!-- Title -->
                    <div class="flex items-center gap-3 mb-4">
                        <div class="w-10 h-10 bg-${course.color}/10 rounded-lg flex items-center justify-center">
                            <i class="fas ${course.icon} text-${course.color}"></i>
                        </div>
                        <h3 class="font-heading text-2xl sm:text-3xl font-bold text-white" data-i18n="${course.id}_title">${t(course.id + '_title')}</h3>
                    </div>

                    <!-- Description -->
                    <p class="text-dragon-gray text-sm sm:text-base leading-relaxed mb-6" data-i18n="${course.id}_desc">
                        ${t(course.id + '_desc')}
                    </p>

                    <!-- Details -->
                    <div class="space-y-3">
                        <div class="flex items-center gap-3 text-sm">
                            <div class="w-8 h-8 bg-${course.color}/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-layer-group text-${course.color} text-xs"></i>
                            </div>
                            <span class="text-white font-medium" data-i18n="${course.id}_classes">${t(course.id + '_classes')}</span>
                        </div>
                        <div class="flex items-center gap-3 text-sm">
                            <div class="w-8 h-8 bg-${course.color}/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-calendar-days text-${course.color} text-xs"></i>
                            </div>
                            <span class="text-dragon-gray" data-i18n="${course.id}_schedule">${t(course.id + '_schedule')}</span>
                        </div>
                        <div class="flex items-center gap-3 text-sm">
                            <div class="w-8 h-8 bg-${course.color}/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-clock text-${course.color} text-xs"></i>
                            </div>
                            <span class="text-dragon-gray" data-i18n="${course.id}_time">${t(course.id + '_time')}</span>
                        </div>
                    </div>

                    <!-- Divider -->
                    <div class="mt-6 pt-6 border-t border-dragon-gray-dark/20">
                        <a href="#footer" class="inline-flex items-center gap-2 text-${course.color} text-sm font-semibold uppercase tracking-wider hover:gap-3 transition-all duration-300">
                            <span data-i18n="hero_cta">${t('hero_cta')}</span>
                            <i class="fas fa-arrow-right text-xs"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;

        return `
            <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 lg:mb-24 last:mb-0">
                ${isEven ? textBlock + imageBlock : imageBlock + textBlock}
            </div>
        `;
    }).join('');

    courses.innerHTML = `
        <div class="relative py-24 sm:py-32 overflow-hidden">
            <!-- Background -->
            <div class="absolute top-1/4 left-0 w-72 h-72 bg-dragon-red/5 rounded-full blur-3xl"></div>
            <div class="absolute bottom-1/4 right-0 w-72 h-72 bg-dragon-blue/5 rounded-full blur-3xl"></div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Section Header -->
                <div class="text-center mb-16 lg:mb-20 reveal">
                    <span class="text-dragon-red font-heading text-sm tracking-[0.3em] block mb-3" data-i18n="courses_label">${t('courses_label')}</span>
                    <h2 class="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                        <span class="text-white" data-i18n="courses_title_1">${t('courses_title_1')}</span>
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-dragon-red to-dragon-blue-light" data-i18n="courses_title_2"> ${t('courses_title_2')}</span>
                    </h2>
                    <div class="section-divider mx-auto mt-6"></div>
                </div>

                <!-- Course Cards -->
                ${cardsHTML}
            </div>
        </div>
    `;
}
