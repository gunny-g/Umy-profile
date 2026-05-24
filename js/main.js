// 개발자 웹 이력서 - 메인 스크립트

document.addEventListener('DOMContentLoaded', function() {
    // 다크모드 토글
    initDarkMode();

    // 부드러운 스크롤 네비게이션
    initSmoothScroll();

    // 스크롤 애니메이션
    initScrollAnimations();

    // 네비게이션 스크롤 효과
    initNavScrollEffect();
});

/**
 * 다크모드 초기화 및 토글
 */
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const html = document.documentElement;

    // 저장된 테마 또는 시스템 설정 확인
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        html.classList.add('dark');
    }

    // 토글 버튼 클릭 이벤트
    darkModeToggle.addEventListener('click', function() {
        html.classList.toggle('dark');

        // 테마 저장
        if (html.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

/**
 * 부드러운 스크롤 네비게이션
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 스크롤 애니메이션 (Intersection Observer)
 */
function initScrollAnimations() {
    // 애니메이션 대상 요소 선택
    const animateElements = document.querySelectorAll(
        'section > div > h2, ' +
        'section > div > div, ' +
        '#skills > div > div > div, ' +
        '#projects > div > div > div, ' +
        '#experience > div > div'
    );

    // 초기 상태 설정
    animateElements.forEach(function(el) {
        el.classList.add('scroll-animate');
    });

    // Intersection Observer 설정
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 한 번 보이면 더 이상 관찰하지 않음
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 요소 관찰 시작
    animateElements.forEach(function(el) {
        observer.observe(el);
    });

    // 프로그레스 바 애니메이션
    initProgressBarAnimation();
}

/**
 * 프로그레스 바 애니메이션
 */
function initProgressBarAnimation() {
    const progressBars = document.querySelectorAll('#skills .h-full');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;

                // 애니메이션 초기화 및 실행
                bar.style.width = '0';
                setTimeout(function() {
                    bar.style.transition = 'width 1s ease-out';
                    bar.style.width = width;
                }, 100);

                progressObserver.unobserve(bar);
            }
        });
    }, observerOptions);

    progressBars.forEach(function(bar) {
        progressObserver.observe(bar);
    });
}

/**
 * 네비게이션 스크롤 효과
 */
function initNavScrollEffect() {
    const nav = document.querySelector('nav');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;

        // 스크롤 방향에 따른 네비게이션 표시/숨김
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // 아래로 스크롤 - 숨김
            nav.style.transform = 'translateY(-100%)';
        } else {
            // 위로 스크롤 - 표시
            nav.style.transform = 'translateY(0)';
        }

        // 상단에서 배경 투명도 조절
        if (currentScrollY > 50) {
            nav.classList.add('shadow-md');
        } else {
            nav.classList.remove('shadow-md');
        }

        lastScrollY = currentScrollY;
    });

    // 트랜지션 추가
    nav.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
}

/**
 * 현재 활성 섹션 하이라이트
 */
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    window.addEventListener('scroll', function() {
        let current = '';
        const navHeight = document.querySelector('nav').offsetHeight;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('text-primary');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('text-primary');
            }
        });
    });
}

// 활성 섹션 하이라이트 초기화
highlightActiveSection();
