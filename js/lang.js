// ===== Language Manager =====
const translations = {
    id: {
        // Nav
        nav_home: 'Beranda',
        nav_about: 'Tentang',
        nav_courses: 'Kelas',
        nav_gallery: 'Galeri',
        nav_contact: 'Kontak',

        // Hero
        hero_subtitle: 'PUSAT PELATIHAN BELA DIRI',
        hero_title_1: 'DRAGON',
        hero_title_2: 'WARRIOR',
        hero_desc: 'Tempat terbaik untuk menempa diri menjadi petarung sejati. Bergabunglah dengan komunitas kami dan kuasai seni bela diri.',
        hero_cta: 'Mulai Latihan',
        hero_explore: 'Jelajahi Kelas',

        // About
        about_label: 'TENTANG KAMI',
        about_title_1: 'Lebih dari Sekedar',
        about_title_2: 'Tempat Latihan',
        about_desc: 'Dragon Warrior adalah pusat pelatihan bela diri premium yang didirikan oleh para atlet dan pelatih berpengalaman. Kami menyediakan fasilitas bertaraf internasional dengan program pelatihan terstruktur untuk semua tingkatan — dari pemula hingga profesional. Misi kami adalah membentuk karakter, disiplin, dan kekuatan melalui seni bela diri.',
        about_desc_2: 'Dengan pelatih bersertifikasi internasional dan lingkungan yang mendukung, kami memastikan setiap anggota mendapatkan pengalaman latihan terbaik.',
        about_stat_years: 'Tahun',
        about_stat_students: 'Murid',
        about_stat_coaches: 'Pelatih',
        about_stat_classes: 'Kelas/Minggu',

        // Courses
        courses_label: 'PROGRAM KAMI',
        courses_title_1: 'Pilih',
        courses_title_2: 'Kelasmu',
        courses_class_count: 'kelas',
        courses_schedule: 'Jadwal',

        // Course Details
        muaythai_title: 'Muay Thai',
        muaythai_desc: 'Seni bela diri dari Thailand yang menggunakan delapan titik serangan — tinju, siku, lutut, dan tendangan. Latihan ini meningkatkan kekuatan, ketahanan, dan refleks pertarungan.',
        muaythai_classes: '4 kelas',
        muaythai_schedule: 'Senin, Rabu, Jumat, Sabtu',
        muaythai_time: '18:00 - 20:00 WIB',

        boxing_title: 'Boxing',
        boxing_desc: 'Tinju klasik yang melatih kecepatan tangan, footwork, dan strategi pertarungan. Program kami dirancang untuk membangun fondasi teknik yang kuat dan meningkatkan kebugaran kardiovaskular.',
        boxing_classes: '4 kelas',
        boxing_schedule: 'Selasa, Kamis, Sabtu, Minggu',
        boxing_time: '17:00 - 19:00 WIB',

        jiujitsu_title: 'Brazilian Jiujitsu',
        jiujitsu_desc: 'Seni bela diri ground-fighting yang berfokus pada teknik kuncian dan submission. BJJ mengajarkan cara mengalahkan lawan yang lebih besar melalui teknik leverage dan kontrol.',
        jiujitsu_classes: '3 kelas',
        jiujitsu_schedule: 'Senin, Rabu, Jumat',
        jiujitsu_time: '19:00 - 21:00 WIB',

        judo_title: 'Judo',
        judo_desc: 'Seni bela diri Jepang yang mengandalkan teknik lemparan dan ground control. Judo melatih keseimbangan, koordinasi, dan kemampuan memanfaatkan tenaga lawan.',
        judo_classes: '3 kelas',
        judo_schedule: 'Selasa, Kamis, Sabtu',
        judo_time: '16:00 - 18:00 WIB',

        kravmaga_title: 'Krav Maga',
        kravmaga_desc: 'Sistem pertahanan diri militer dari Israel yang dirancang untuk situasi nyata. Krav Maga mengajarkan teknik cepat dan efektif untuk menghadapi berbagai ancaman.',
        kravmaga_classes: '3 kelas',
        kravmaga_schedule: 'Senin, Rabu, Sabtu',
        kravmaga_time: '20:00 - 22:00 WIB',

        // Gallery
        gallery_label: 'GALERI',
        gallery_title_1: 'Momen',
        gallery_title_2: 'Terbaik',

        // Footer
        footer_title: 'Siap Menjadi Petarung?',
        footer_desc: 'Hubungi kami dan mulai perjalanan bela diri Anda hari ini.',
        footer_contact: 'Hubungi Kami',
        footer_follow: 'Ikuti Kami',
        footer_location: 'Lokasi Kami',
        footer_rights: 'Hak Cipta Dilindungi.',
    },
    en: {
        // Nav
        nav_home: 'Home',
        nav_about: 'About',
        nav_courses: 'Courses',
        nav_gallery: 'Gallery',
        nav_contact: 'Contact',

        // Hero
        hero_subtitle: 'MARTIAL ARTS TRAINING CENTER',
        hero_title_1: 'DRAGON',
        hero_title_2: 'WARRIOR',
        hero_desc: 'The ultimate place to forge yourself into a true fighter. Join our community and master the martial arts.',
        hero_cta: 'Start Training',
        hero_explore: 'Explore Classes',

        // About
        about_label: 'ABOUT US',
        about_title_1: 'More Than Just a',
        about_title_2: 'Training Ground',
        about_desc: 'Dragon Warrior is a premium martial arts training center founded by experienced athletes and coaches. We provide world-class facilities with structured training programs for all levels — from beginners to professionals. Our mission is to build character, discipline, and strength through martial arts.',
        about_desc_2: 'With internationally certified coaches and a supportive environment, we ensure every member gets the best training experience.',
        about_stat_years: 'Years',
        about_stat_students: 'Students',
        about_stat_coaches: 'Coaches',
        about_stat_classes: 'Classes/Week',

        // Courses
        courses_label: 'OUR PROGRAMS',
        courses_title_1: 'Choose Your',
        courses_title_2: 'Class',
        courses_class_count: 'classes',
        courses_schedule: 'Schedule',

        // Course Details
        muaythai_title: 'Muay Thai',
        muaythai_desc: 'A Thai martial art using eight points of contact — fists, elbows, knees, and kicks. This training improves strength, endurance, and combat reflexes.',
        muaythai_classes: '4 classes',
        muaythai_schedule: 'Mon, Wed, Fri, Sat',
        muaythai_time: '6:00 PM - 8:00 PM',

        boxing_title: 'Boxing',
        boxing_desc: 'Classic boxing that trains hand speed, footwork, and fighting strategy. Our program is designed to build strong technical foundations and improve cardiovascular fitness.',
        boxing_classes: '4 classes',
        boxing_schedule: 'Tue, Thu, Sat, Sun',
        boxing_time: '5:00 PM - 7:00 PM',

        jiujitsu_title: 'Brazilian Jiujitsu',
        jiujitsu_desc: 'A ground-fighting martial art focused on locking techniques and submissions. BJJ teaches how to defeat larger opponents through leverage and control.',
        jiujitsu_classes: '3 classes',
        jiujitsu_schedule: 'Mon, Wed, Fri',
        jiujitsu_time: '7:00 PM - 9:00 PM',

        judo_title: 'Judo',
        judo_desc: 'A Japanese martial art relying on throwing techniques and ground control. Judo trains balance, coordination, and the ability to use opponent\'s force.',
        judo_classes: '3 classes',
        judo_schedule: 'Tue, Thu, Sat',
        judo_time: '4:00 PM - 6:00 PM',

        kravmaga_title: 'Krav Maga',
        kravmaga_desc: 'An Israeli military self-defense system designed for real-life situations. Krav Maga teaches quick and effective techniques to face various threats.',
        kravmaga_classes: '3 classes',
        kravmaga_schedule: 'Mon, Wed, Sat',
        kravmaga_time: '8:00 PM - 10:00 PM',

        // Gallery
        gallery_label: 'GALLERY',
        gallery_title_1: 'Best',
        gallery_title_2: 'Moments',

        // Footer
        footer_title: 'Ready to Become a Fighter?',
        footer_desc: 'Contact us and start your martial arts journey today.',
        footer_contact: 'Contact Us',
        footer_follow: 'Follow Us',
        footer_location: 'Our Location',
        footer_rights: 'All Rights Reserved.',
    }
};

let currentLang = localStorage.getItem('dragon-lang') || 'id';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('dragon-lang', lang);
    document.documentElement.lang = lang;

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update lang label
    const langLabel = document.getElementById('lang-label');
    if (langLabel) {
        langLabel.textContent = lang.toUpperCase();
    }
}

function toggleLanguage() {
    const newLang = currentLang === 'id' ? 'en' : 'id';
    setLanguage(newLang);
}

function t(key) {
    return translations[currentLang][key] || key;
}
