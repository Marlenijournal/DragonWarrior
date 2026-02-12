// ===== Footer Section =====
function renderFooter() {
    const footer = document.getElementById('footer');
    const yr = new Date().getFullYear();
    const desc = t('about_desc').substring(0, 150);

    footer.innerHTML = `
    <div class="relative bg-dragon-black-light border-t border-dragon-gray-dark/20">
        <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-dragon-red/50 to-transparent"></div>

        <!-- CTA Banner -->
        <div class="relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-dragon-red/10 via-dragon-black-light to-dragon-blue/10"></div>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center relative z-10 reveal">
                <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" data-i18n="footer_title">${t('footer_title')}</h2>
                <p class="text-dragon-gray text-base sm:text-lg max-w-xl mx-auto mb-8" data-i18n="footer_desc">${t('footer_desc')}</p>
                <a href="https://wa.me/6281234567890" target="_blank" class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-heading text-sm uppercase tracking-widest rounded-lg hover:shadow-lg hover:shadow-dragon-red/30 transition-all duration-300 red-glow">
                    <i class="fab fa-whatsapp text-lg"></i><span>WhatsApp</span>
                </a>
            </div>
        </div>

        <!-- Main Footer -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                <!-- Contact -->
                <div class="reveal">
                    <div class="flex items-center gap-3 mb-6">
                        <div class="w-10 h-10 bg-gradient-to-br from-dragon-red to-dragon-red-dark rounded-lg flex items-center justify-center">
                            <i class="fas fa-dragon text-white text-lg"></i>
                        </div>
                        <span class="font-heading text-xl font-bold tracking-wider uppercase"><span class="text-dragon-red">Dragon</span> Warrior</span>
                    </div>
                    <p class="text-dragon-gray text-sm leading-relaxed mb-6">${desc}...</p>
                    <h4 class="font-heading text-sm uppercase tracking-widest text-white mb-4" data-i18n="footer_contact">${t('footer_contact')}</h4>
                    <div class="space-y-3">
                        <a href="tel:+6281234567890" class="flex items-center gap-3 text-dragon-gray hover:text-dragon-red transition-colors text-sm"><i class="fas fa-phone text-dragon-red"></i><span>+62 812-3456-7890</span></a>
                        <a href="mailto:info@dragonwarrior.com" class="flex items-center gap-3 text-dragon-gray hover:text-dragon-red transition-colors text-sm"><i class="fas fa-envelope text-dragon-red"></i><span>info@dragonwarrior.com</span></a>
                        <div class="flex items-center gap-3 text-dragon-gray text-sm"><i class="fas fa-location-dot text-dragon-red"></i><span>Jl. Bela Diri No. 88, Jakarta</span></div>
                    </div>
                </div>

                <!-- Social -->
                <div class="reveal">
                    <h4 class="font-heading text-sm uppercase tracking-widest text-white mb-6" data-i18n="footer_follow">${t('footer_follow')}</h4>
                    <div class="grid grid-cols-2 gap-3">
                        ${socialLink('https://instagram.com', 'fab fa-instagram', 'Instagram', 'from-purple-600 to-pink-500', 'pink-500')}
                        ${socialLink('https://x.com', 'fab fa-x-twitter', 'X', 'from-gray-700 to-gray-900', 'gray-400')}
                        ${socialLink('https://tiktok.com', 'fab fa-tiktok', 'TikTok', 'from-gray-900 via-pink-500 to-cyan-400', 'cyan-400')}
                        ${socialLink('https://youtube.com', 'fab fa-youtube', 'YouTube', 'from-red-900 via-red-500 to-red-400', 'red-400')}
                    </div>
                </div>

                <!-- Maps -->
                <div class="reveal md:col-span-2 lg:col-span-1">
                    <h4 class="font-heading text-sm uppercase tracking-widest text-white mb-6" data-i18n="footer_location">${t('footer_location')}</h4>
                    <div class="map-container rounded-xl overflow-hidden border border-dragon-gray-dark/20 red-glow">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.194741!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1640000000000!5m2!1sen!2sid" width="100%" height="280" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bottom -->
        <div class="border-t border-dragon-gray-dark/20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p class="text-dragon-gray text-xs sm:text-sm">&copy; ${yr} Dragon Warrior. <span data-i18n="footer_rights">${t('footer_rights')}</span></p>
                <a href="#hero" class="text-dragon-gray hover:text-dragon-red transition-colors text-xs uppercase tracking-wider"><i class="fas fa-arrow-up mr-1"></i> Top</a>
            </div>
        </div>
    </div>`;
}

function socialLink(href, icon, label, gradient, hoverColor) {
    return `<a href="${href}" target="_blank" class="flex items-center gap-3 p-3 bg-dragon-black-card border border-dragon-gray-dark/20 rounded-xl hover:border-${hoverColor}/30 hover:bg-${hoverColor}/5 transition-all duration-300 group">
        <div class="w-10 h-10 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center"><i class="${icon} text-white"></i></div>
        <span class="text-dragon-gray group-hover:text-white text-sm font-medium">${label}</span>
    </a>`;
}
