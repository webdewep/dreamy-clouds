/**
 * Dreamy GSAP Wedding Invitation Logic
 */
document.addEventListener('DOMContentLoaded', () => {

    // Регистрация плагина ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // ==========================================
    // 0. МОБИЛЬНОЕ МЕНЮ (МЕНЮ-БУРГЕР)
    // ==========================================
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('main-nav');
    const bodyElement = document.body;
    const menuLinks = document.querySelectorAll('.nav__link');

    const toggleMenu = () => {
        const isActive = navMenu.classList.toggle('is-active');
        navToggle.classList.toggle('is-active');
        bodyElement.classList.toggle('no-scroll');
        navToggle.setAttribute('aria-expanded', isActive);
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', toggleMenu);
    }

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('is-active')) {
                toggleMenu();
            }
        });
    });

    // ==========================================
    // 1. АНИМАЦИЯ ПОЯВЛЕНИЯ ПЕРВОГО ЭКРАНА (HERO)
    // ==========================================
    const heroTl = gsap.timeline();

    heroTl.from('.heart-cloud', {
        scale: 0.4,
        opacity: 0,
        duration: 2.2,
        ease: 'elastic.out(1, 0.75)'
    });

    heroTl.from('.hero__suptitle', { opacity: 0, y: 20, duration: 0.8 }, '-=1.2');
    heroTl.from('.hero__title', { opacity: 0, y: 30, duration: 1 }, '-=0.9');
    heroTl.from('.hero__date', { opacity: 0, y: 20, duration: 0.8 }, '-=0.7');
    heroTl.from('.countdown', { opacity: 0, scale: 0.9, y: 15, duration: 0.8 }, '-=0.5');
    heroTl.from('.hero__scroll-down', { opacity: 0, duration: 0.5 }, '-=0.3');

    // ==========================================
    // 2. ИНТЕРАКТИВНЫЙ SCROLLTRIGGER-ПАРАЛЛАКС HERO ОБЛАКОВ
    // ==========================================
    gsap.to('.cloud-parallax--left', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        x: '-100%',
        y: '-10%',
        rotate: -15,
        opacity: 0
    });

    gsap.to('.cloud-parallax--right', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        x: '100%',
        y: '-10%',
        rotate: 15,
        opacity: 0
    });

    // ==========================================
    // 3. БЕСКОНЕЧНЫЙ ДРЕЙФ ОБЛАКОВ ЧЕРЕЗ ВСЕ ЭКРАНЫ
    // ==========================================
    gsap.utils.toArray('.drifting-cloud').forEach((cloud, index) => {
        const startX = -250;
        const randomY = gsap.utils.random(10, 85);
        const randomScale = gsap.utils.random(0.6, 1.4);
        const randomSpeed = gsap.utils.random(45, 75);

        gsap.set(cloud, { x: startX, yPercent: randomY, scale: randomScale, width: 220, height: 160 });

        const floatLoop = () => {
            gsap.to(cloud, {
                x: window.innerWidth + 250,
                duration: randomSpeed,
                ease: 'none',
                onComplete: () => {
                    gsap.set(cloud, { 
                        x: -250, 
                        yPercent: gsap.utils.random(10, 85), 
                        scale: gsap.utils.random(0.6, 1.4) 
                    });
                    floatLoop();
                }
            });
        };

        gsap.delayedCall(index * 15, floatLoop);
    });

    // Бесконечное покачивание точечного декора
    gsap.utils.toArray('.bg-cloud').forEach(cloud => {
        gsap.to(cloud, {
            x: 'random(-15, 15)',
            y: 'random(-25, 25)',
            rotation: 'random(-5, 5)',
            duration: 'random(6, 10)',
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });

    gsap.utils.toArray('.bg-heart').forEach(heart => {
        gsap.to(heart, {
            x: 'random(-10, 10)',
            y: 'random(-20, 20)',
            scale: 'random(0.92, 1.08)',
            rotation: 'random(-6, 6)',
            duration: 'random(5, 8)',
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });

    // ==========================================
    // 4. ПЛАВНОЕ ПОЯВЛЕНИЕ КАРТОЧЕК СЕКЦИЙ СНИЗУ
    // ==========================================
    const sections = ['#invitation-card', '#location-card', '#rsvp-card'];
    sections.forEach(selector => {
        gsap.from(selector, {
            scrollTrigger: {
                trigger: selector,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 1.2,
            ease: 'power3.out'
        });
    });

    // Ступенчатое появление овальных карточек таймлайна
    gsap.from('.timeline-cloud', {
        scrollTrigger: {
            trigger: '#timeline',
            start: 'top 90%'
        },
        opacity: 0,
        scale: 0.8,
        y: 35,
        stagger: 0.15,
        duration: 1.2,
        ease: 'back.out(1.4)',
        clearProps: 'all'
    });

    // Перезапуск триггеров после загрузки страницы
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });

    // ==========================================
    // 5. МАГНИТНЫЙ ЭФФЕКТ СЕРДЦА-ОБЛАКА (ПРИТЯЖЕНИЕ К МЫШИ)
    // ==========================================
    const cloudWrapper = document.querySelector('.heart-cloud-wrapper');
    const cloudImg = document.querySelector('.heart-cloud');

    if (cloudWrapper && cloudImg) {
        window.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const boundingBox = cloudWrapper.getBoundingClientRect();
            
            const centerX = boundingBox.left + boundingBox.width / 2;
            const centerY = boundingBox.top + boundingBox.height / 2;

            const deltaX = clientX - centerX;
            const deltaY = clientY - centerY;

            gsap.to(cloudImg, {
                x: deltaX * 0.08,
                y: deltaY * 0.08,
                rotate: deltaX * 0.02,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        cloudWrapper.addEventListener('mouseleave', () => {
            gsap.to(cloudImg, {
                x: 0,
                y: 0,
                rotate: 0,
                duration: 1.2,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    }

    // ==========================================
    // 6. ВОЛШЕБНЫЕ ИСКОРКИ ЗА КУРСOРОМ (SPARKLES)
    // ==========================================
    const sparkleContainer = document.getElementById('sparkle-container');

    window.addEventListener('mousemove', (e) => {
        if (Math.random() < 0.15) {
            createSparkle(e.clientX, e.clientY);
        }
    });

    function createSparkle(x, y) {
        const span = document.createElement('span');
        span.classList.add('sparkle');
        
        const size = Math.random() * 8 + 4;
        span.style.width = `${size}px`;
        span.style.height = `${size}px`;
        
        span.style.left = `${x}px`;
        span.style.top = `${y}px`;

        sparkleContainer.appendChild(span);

        gsap.to(span, {
            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 100,
            opacity: 0,
            scale: 0.1,
            duration: Math.random() * 1.5 + 0.8,
            ease: 'power2.out',
            onComplete: () => {
                span.remove();
            }
        });
    }

    // ==========================================
    // 7. ОБРАТНЫЙ ТАЙМЕР ОТСЧЕТА (COUNTDOWN)
    // ==========================================
    const countdownElement = document.getElementById('countdown');
    
    if (countdownElement) {
        const targetDateString = countdownElement.getAttribute('data-date');
        const targetDate = new Date(targetDateString).getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference < 0) {
                countdownElement.innerHTML = '<div style="font-size: 1.1rem; color: var(--primary-pink); font-weight: 500; letter-spacing: 1px;">Полет начался! Ждем вас!</div>';
                clearInterval(timerInterval);
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            const dEl = document.getElementById('days');
            const hEl = document.getElementById('hours');
            const mEl = document.getElementById('minutes');
            const sEl = document.getElementById('seconds');

            if (dEl && hEl && mEl && sEl) {
                dEl.textContent = String(days).padStart(2, '0');
                hEl.textContent = String(hours).padStart(2, '0');
                mEl.textContent = String(minutes).padStart(2, '0');
                sEl.textContent = String(seconds).padStart(2, '0');
            }
        };

        updateTimer();
        const timerInterval = setInterval(updateTimer, 1000);
    }

    // ==========================================
    // 8. ИНТЕРАКТИВНЫЙ РАЗВОРОТ ФОРМЫ (РУССКИЕ КЛЮЧИ)
    // ==========================================
    const attendanceRadios = document.querySelectorAll('input[name="Присутствие"]');
    const optionalFields = document.getElementById('optional-fields');
    const partnerField = document.getElementById('partner-field');
    const partnerInput = document.getElementById('partner_name');

    attendanceRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            const val = radio.value;

            if (val === 'Да, обязательно приеду') {
                gsap.set(optionalFields, { display: 'block' });
                gsap.to(optionalFields, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power2.out', onComplete: () => ScrollTrigger.refresh() });
                
                gsap.to(partnerField, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.inOut', onComplete: () => {
                    partnerField.style.display = 'none';
                    partnerInput.required = false;
                    partnerInput.value = '';
                    partnerInput.classList.remove('is-invalid');
                    ScrollTrigger.refresh();
                }});
            } else if (val === 'Приду с парой') {
                gsap.set(optionalFields, { display: 'block' });
                gsap.set(partnerField, { display: 'block' });

                gsap.to(optionalFields, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power2.out' });
                gsap.to(partnerField, { height: 'auto', opacity: 1, duration: 0.4, ease: 'power2.out', onComplete: () => {
                    partnerInput.required = true;
                    ScrollTrigger.refresh();
                }});
            } else if (val === 'Не смогу быть с вами') {
                // Теперь условие срабатывает со 100% точностью
                gsap.to(optionalFields, { height: 0, opacity: 0, duration: 0.4, ease: 'power2.inOut', onComplete: () => {
                    optionalFields.style.display = 'none';
                    partnerField.style.display = 'none';
                    partnerInput.required = false;
                    partnerInput.value = '';
                    partnerInput.classList.remove('is-invalid');
                    ScrollTrigger.refresh();
                }});
            }
        });
    });

    // ==========================================
    // 9. ОТПРАВКА RSVP И САЛЮТ ИЗ СЕРДЕЦ
    // ==========================================
    const rsvpForm = document.getElementById('rsvp-form');
    const formStatus = document.getElementById('form-status');
    const nameInput = document.getElementById('name');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn__text');
    const btnLoader = submitBtn.querySelector('.btn__loader');

    function triggerSuccessHearts() {
        const btnRect = submitBtn.getBoundingClientRect();
        const startX = btnRect.left + btnRect.width / 2;
        const startY = btnRect.top + btnRect.height / 2;

        for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = `${startX}px`;
            heart.style.top = `${startY}px`;
            heart.style.fontSize = `${Math.random() * 15 + 10}px`;
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '2000';
            heart.style.opacity = '1';
            
            document.body.appendChild(heart);

            gsap.to(heart, {
                x: (Math.random() - 0.5) * 400,
                y: -Math.random() * 300 - 50,
                opacity: 0,
                scale: 0.3,
                rotate: (Math.random() - 0.5) * 360,
                duration: Math.random() * 2 + 1,
                ease: 'power3.out',
                onComplete: () => {
                    heart.remove();
                }
            });
        }
    }

    const header = document.querySelector('.header');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            let isFormValid = true;

            // Валидация ФИО
            if (!nameInput.value.trim() || nameInput.value.length < 2) {
                nameInput.classList.add('is-invalid');
                nameInput.focus();
                isFormValid = false;
            } else {
                nameInput.classList.remove('is-invalid');
            }

            // Валидация ФИО партнера
            if (partnerInput.required) {
                if (!partnerInput.value.trim() || partnerInput.value.length < 2) {
                    partnerInput.classList.add('is-invalid');
                    if (isFormValid) partnerInput.focus();
                    isFormValid = false;
                } else {
                    partnerInput.classList.remove('is-invalid');
                }
            }

            if (!isFormValid) return;

            const formData = new FormData(rsvpForm);
            const data = {};
            
            // Сбор чекбоксов алкоголя (поддержка кириллицы)
            const drinksSelected = [];
            formData.forEach((value, key) => {
                if (key === 'Напитки[]') {
                    drinksSelected.push(value);
                } else {
                    data[key] = value;
                }
            });
            if (drinksSelected.length > 0) {
                data['Предпочтения по алкоголю'] = drinksSelected.join(', ');
            }

            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoader.style.display = 'inline-block';
            formStatus.style.display = 'none';

            try {
                const response = await fetch(rsvpForm.action, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                if (response.ok) {
                    formStatus.textContent = 'Ура! Ответ улетел к нам в облака.';
                    formStatus.className = 'form-status form-status--success';
                    formStatus.style.display = 'block';
                    
                    triggerSuccessHearts();
                    rsvpForm.reset();
                    
                    gsap.to(optionalFields, { height: 0, opacity: 0, duration: 0.4, onComplete: () => {
                        optionalFields.style.display = 'none';
                        partnerField.style.display = 'none';
                        partnerInput.required = false;
                        ScrollTrigger.refresh();
                    }});
                } else {
                    throw new Error('Ошибка отправки');
                }
            } catch (error) {
                formStatus.textContent = 'Попытка не удалась. Напишите нам напрямую, пожалуйста!';
                formStatus.className = 'form-status form-status--error';
                formStatus.style.display = 'block';
            } finally {
                submitBtn.disabled = false;
                btnText.style.display = 'inline-block';
                btnLoader.style.display = 'none';
            }
        });
    }
});