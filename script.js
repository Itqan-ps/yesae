// إضافة نجوم متلألئة عشوائية
function createTwinklingStars() {
    const container = document.querySelector('.stars-container');
    
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'twinkling-star';
        
        // موقع عشوائي
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        
        // حجم عشوائي
        const size = Math.random() * 3 + 1;
        
        // تأخير عشوائي للتلألؤ
        const delay = Math.random() * 3;
        
        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDelay = delay + 's';
        
        container.appendChild(star);
    }
}

// إضافة نجوم ساقطة
function createShootingStar() {
    const shootingStar = document.createElement('div');
    shootingStar.style.position = 'absolute';
    shootingStar.style.width = '2px';
    shootingStar.style.height = '2px';
    shootingStar.style.background = '#fff';
    shootingStar.style.borderRadius = '50%';
    shootingStar.style.boxShadow = '0 0 10px #fff, 0 0 20px #fff, 0 0 30px #fff';
    
    // موقع البداية العشوائي
    const startX = Math.random() * window.innerWidth;
    const startY = -10;
    
    shootingStar.style.left = startX + 'px';
    shootingStar.style.top = startY + 'px';
    
    document.querySelector('.stars-container').appendChild(shootingStar);
    
    // تحريك النجم الساقط
    const duration = Math.random() * 3000 + 2000; // 2-5 ثواني
    const endX = startX + (Math.random() * 200 - 100);
    const endY = window.innerHeight + 10;
    
    shootingStar.animate([
        { transform: `translate(0, 0)`, opacity: 1 },
        { transform: `translate(${endX - startX}px, ${endY - startY}px)`, opacity: 0 }
    ], {
        duration: duration,
        easing: 'ease-out'
    }).onfinish = () => {
        shootingStar.remove();
    };
}

// تأثير تفاعلي عند تحريك الماوس
function addMouseEffect() {
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // إنشاء نجمة صغيرة عند موقع الماوس
        const mouseStar = document.createElement('div');
        mouseStar.style.position = 'absolute';
        mouseStar.style.left = mouseX + 'px';
        mouseStar.style.top = mouseY + 'px';
        mouseStar.style.width = '3px';
        mouseStar.style.height = '3px';
        mouseStar.style.background = '#fff';
        mouseStar.style.borderRadius = '50%';
        mouseStar.style.pointerEvents = 'none';
        mouseStar.style.zIndex = '10';
        
        document.body.appendChild(mouseStar);
        
        // إزالة النجمة بعد فترة قصيرة
        setTimeout(() => {
            mouseStar.style.transition = 'opacity 1s';
            mouseStar.style.opacity = '0';
            setTimeout(() => {
                if (mouseStar.parentNode) {
                    mouseStar.remove();
                }
            }, 1000);
        }, 100);
    });
}

// إنشاء نجوم واقعية متنوعة
function createRealisticStars() {
    const container = document.querySelector('.stars-container');
    
    // نجوم لامعة كبيرة
    for (let i = 0; i < 15; i++) {
        const star = document.createElement('div');
        star.className = 'bright-star';
        
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const size = Math.random() * 6 + 4; // 4-10px
        const delay = Math.random() * 3;
        
        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDelay = delay + 's';
        
        container.appendChild(star);
    }
    
    // نجوم الكوكبات
    for (let i = 0; i < 25; i++) {
        const star = document.createElement('div');
        star.className = 'constellation-star';
        
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const size = Math.random() * 4 + 2; // 2-6px
        const delay = Math.random() * 5;
        
        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDelay = delay + 's';
        
        container.appendChild(star);
    }
    
    // نجوم ملونة (عمالقة حمراء، نجوم زرقاء، نجوم صفراء)
    const coloredStarTypes = ['red-giant', 'blue-star', 'yellow-star'];
    
    for (let i = 0; i < 12; i++) {
        const star = document.createElement('div');
        const starType = coloredStarTypes[Math.floor(Math.random() * coloredStarTypes.length)];
        star.className = `bright-star ${starType}`;
        
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const size = Math.random() * 8 + 3; // 3-11px
        const delay = Math.random() * 7;
        
        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDelay = delay + 's';
        
        container.appendChild(star);
    }
}

// إنشاء نجوم ساقطة واقعية
function createRealisticShootingStar() {
    const shootingStar = document.createElement('div');
    shootingStar.style.position = 'absolute';
    shootingStar.style.width = '3px';
    shootingStar.style.height = '3px';
    shootingStar.style.background = 'linear-gradient(45deg, #fff, #ffeb3b)';
    shootingStar.style.borderRadius = '50%';
    shootingStar.style.boxShadow = '0 0 15px #fff, 0 0 25px #ffeb3b, 0 0 35px #ffeb3b';
    
    // ذيل النجم الساقط
    shootingStar.style.filter = 'blur(0.5px)';
    shootingStar.style.background = 'linear-gradient(45deg, rgba(255,255,255,1) 0%, rgba(255,235,59,0.8) 50%, transparent 100%)';
    shootingStar.style.width = '40px';
    shootingStar.style.height = '2px';
    shootingStar.style.borderRadius = '50px';
    
    const startX = Math.random() * window.innerWidth;
    const startY = -20;
    
    shootingStar.style.left = startX + 'px';
    shootingStar.style.top = startY + 'px';
    
    document.querySelector('.stars-container').appendChild(shootingStar);
    
    const duration = Math.random() * 2000 + 1500; // 1.5-3.5 ثانية
    const endX = startX + (Math.random() * 400 - 200);
    const endY = window.innerHeight + 50;
    const rotation = Math.random() * 60 - 30; // دوران عشوائي
    
    shootingStar.animate([
        { 
            transform: `translate(0, 0) rotate(${rotation}deg)`, 
            opacity: 0 
        },
        { 
            transform: `translate(${(endX - startX) * 0.1}px, ${(endY - startY) * 0.1}px) rotate(${rotation}deg)`, 
            opacity: 1 
        },
        { 
            transform: `translate(${endX - startX}px, ${endY - startY}px) rotate(${rotation}deg)`, 
            opacity: 0 
        }
    ], {
        duration: duration,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => {
        shootingStar.remove();
    };
}

// إنشاء كوكبة نجوم
function createConstellation() {
    const constellationStars = [];
    const centerX = Math.random() * (window.innerWidth - 200) + 100;
    const centerY = Math.random() * (window.innerHeight - 200) + 100;
    
    // إنشاء 5-8 نجوم في الكوكبة
    const starCount = Math.floor(Math.random() * 4) + 5;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'constellation-star';
        
        const angle = (i / starCount) * Math.PI * 2;
        const radius = Math.random() * 80 + 40;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        const size = Math.random() * 3 + 2;
        
        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDelay = (i * 0.5) + 's';
        
        document.querySelector('.stars-container').appendChild(star);
        constellationStars.push(star);
    }
}

// وظائف التنقل للجوال
function initMobileNavigation() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const desktopNavLinks = document.querySelectorAll('.nav-link');
    
    // تبديل القائمة المحمولة
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });
    
    // إغلاق القائمة عند النقر على رابط
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
            
            // إزالة الفئة النشطة من جميع الروابط
            mobileNavLinks.forEach(l => l.classList.remove('active'));
            desktopNavLinks.forEach(l => l.classList.remove('active'));
            
            // إضافة الفئة النشطة للرابط المحدد
            link.classList.add('active');
            
            // تحديث الرابط المقابل في سطح المكتب
            const href = link.getAttribute('href');
            const desktopLink = document.querySelector(`.nav-link[href="${href}"]`);
            if (desktopLink) {
                desktopLink.classList.add('active');
            }
        });
    });
    
    // التعامل مع روابط سطح المكتب
    desktopNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            // إزالة الفئة النشطة من جميع الروابط
            desktopNavLinks.forEach(l => l.classList.remove('active'));
            mobileNavLinks.forEach(l => l.classList.remove('active'));
            
            // إضافة الفئة النشطة للرابط المحدد
            link.classList.add('active');
            
            // تحديث الرابط المقابل في الجوال
            const href = link.getAttribute('href');
            const mobileLink = document.querySelector(`.mobile-nav-link[href="${href}"]`);
            if (mobileLink) {
                mobileLink.classList.add('active');
            }
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!mobileMenuBtn.contains(e.target) && !mobileNav.contains(e.target)) {
            mobileMenuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
        }
    });
}

// تشغيل الوظائف عند تحميل الصفحة
window.addEventListener('load', () => {
    createRealisticStars();
    initMobileNavigation();
    
    // إنشاء كوكبات نجوم
    for (let i = 0; i < 3; i++) {
        setTimeout(() => createConstellation(), i * 2000);
    }
    
    // نجوم ساقطة كل 4-8 ثواني
    function scheduleNextShootingStar() {
        const delay = Math.random() * 4000 + 4000; // 4-8 ثواني
        setTimeout(() => {
            createRealisticShootingStar();
            scheduleNextShootingStar();
        }, delay);
    }
    scheduleNextShootingStar();
    
    // تحديث النجوم كل 15 ثانية
    setInterval(() => {
        const dynamicStars = document.querySelectorAll('.bright-star, .constellation-star');
        dynamicStars.forEach(star => {
            if (Math.random() < 0.3) { // 30% احتمال تحديث موقع النجم
                star.style.left = Math.random() * window.innerWidth + 'px';
                star.style.top = Math.random() * window.innerHeight + 'px';
            }
        });
    }, 15000);
});

// تحديث النجوم عند تغيير حجم النافذة
window.addEventListener('resize', () => {
    const allDynamicStars = document.querySelectorAll('.bright-star, .constellation-star');
    allDynamicStars.forEach(star => star.remove());
    createRealisticStars();
    
    // إعادة إنشاء الكوكبات
    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createConstellation(), i * 1000);
        }
    }, 500);
});