// ===== About Section =====
function renderAbout() {
    const about = document.getElementById('about');
    about.innerHTML = `
        <div class="relative py-24 sm:py-32 overflow-hidden">
            <!-- Background accents -->
            <div class="absolute top-0 right-0 w-96 h-96 bg-dragon-red/5 rounded-full blur-3xl"></div>
            <div class="absolute bottom-0 left-0 w-96 h-96 bg-dragon-blue/5 rounded-full blur-3xl"></div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Section Header -->
                <div class="text-center mb-16 reveal">
                    <span class="text-dragon-red font-heading text-sm tracking-[0.3em] block mb-3" data-i18n="about_label">${t('about_label')}</span>
                    <h2 class="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                        <span class="text-white" data-i18n="about_title_1">${t('about_title_1')}</span>
                        <br>
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-dragon-red to-dragon-blue-light" data-i18n="about_title_2">${t('about_title_2')}</span>
                    </h2>
                    <div class="section-divider mx-auto mt-6"></div>
                </div>

                <!-- Content Grid -->
                <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
                    <!-- Left: Image -->
                    <div class="relative reveal-left">
                        <div class="relative rounded-2xl overflow-hidden red-glow">
                            <img src="./img/gallery7.jpg" alt="Dragon Warrior Gym" class="w-full h-[400px] sm:h-[500px] object-cover">
                            <div class="absolute inset-0 bg-gradient-to-t from-dragon-black/60 to-transparent"></div>
                        </div>
                        <!-- Floating badge -->
                        <div class="absolute -bottom-6 -right-4 sm:right-6 bg-dragon-black-card border border-dragon-red/20 rounded-xl px-6 py-4 shadow-2xl floating">
                            <div class="text-center">
                                <span class="block font-heading text-3xl font-bold text-dragon-red">10+</span>
                                <span class="text-dragon-gray text-xs uppercase tracking-wider" data-i18n="about_stat_years">${t('about_stat_years')}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Right: Text -->
                    <div class="reveal-right">
                        <p class="text-dragon-gray text-base sm:text-lg leading-relaxed mb-6" data-i18n="about_desc">
                            ${t('about_desc')}
                        </p>
                        <p class="text-dragon-gray/80 text-sm sm:text-base leading-relaxed mb-8" data-i18n="about_desc_2">
                            ${t('about_desc_2')}
                        </p>

                        <!-- Features -->
                        <div class="grid grid-cols-2 gap-4">
                            <div class="flex items-center gap-3 p-3 bg-dragon-black-card rounded-xl border border-dragon-gray-dark/20">
                                <div class="w-10 h-10 bg-dragon-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-shield-halved text-dragon-red"></i>
                                </div>
                                <span class="text-sm text-white font-medium">Professional Coaches</span>
                            </div>
                            <div class="flex items-center gap-3 p-3 bg-dragon-black-card rounded-xl border border-dragon-gray-dark/20">
                                <div class="w-10 h-10 bg-dragon-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-dumbbell text-dragon-blue-light"></i>
                                </div>
                                <span class="text-sm text-white font-medium">Modern Facilities</span>
                            </div>
                            <div class="flex items-center gap-3 p-3 bg-dragon-black-card rounded-xl border border-dragon-gray-dark/20">
                                <div class="w-10 h-10 bg-dragon-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-users text-dragon-red"></i>
                                </div>
                                <span class="text-sm text-white font-medium">All Levels Welcome</span>
                            </div>
                            <div class="flex items-center gap-3 p-3 bg-dragon-black-card rounded-xl border border-dragon-gray-dark/20">
                                <div class="w-10 h-10 bg-dragon-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-trophy text-dragon-blue-light"></i>
                                </div>
                                <span class="text-sm text-white font-medium">Competition Ready</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Stats Bar -->
                <div class="reveal">
                    <div class="bg-dragon-black-card border border-dragon-gray-dark/20 rounded-2xl p-8 sm:p-10">
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div class="stat-item text-center">
                                <span class="block font-heading text-4xl sm:text-5xl font-bold text-dragon-red counter" data-target="10">0</span>
                                <span class="text-dragon-gray text-sm uppercase tracking-wider mt-1 block" data-i18n="about_stat_years">${t('about_stat_years')}</span>
                            </div>
                            <div class="stat-item text-center">
                                <span class="block font-heading text-4xl sm:text-5xl font-bold text-white counter" data-target="500">0</span>
                                <span class="text-dragon-gray text-sm uppercase tracking-wider mt-1 block" data-i18n="about_stat_students">${t('about_stat_students')}</span>
                            </div>
                            <div class="stat-item text-center">
                                <span class="block font-heading text-4xl sm:text-5xl font-bold text-dragon-blue-light counter" data-target="15">0</span>
                                <span class="text-dragon-gray text-sm uppercase tracking-wider mt-1 block" data-i18n="about_stat_coaches">${t('about_stat_coaches')}</span>
                            </div>
                            <div class="stat-item text-center">
                                <span class="block font-heading text-4xl sm:text-5xl font-bold text-white counter" data-target="30">0</span>
                                <span class="text-dragon-gray text-sm uppercase tracking-wider mt-1 block" data-i18n="about_stat_classes">${t('about_stat_classes')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
