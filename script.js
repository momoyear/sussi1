document.addEventListener('DOMContentLoaded', function() {
    // Navigation active state
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Sidebar menu items interaction
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            menuItems.forEach(i => i.style.background = '');
            if (!this.classList.contains('add-task')) {
                this.style.background = '#f0f0f0';
            }
        });
    });

    // Task items interaction
    const taskItems = document.querySelectorAll('.task-item');
    taskItems.forEach(item => {
        item.addEventListener('click', function(e) {
            taskItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Button interactions
    const btnDownload = document.querySelector('.btn-download');
    const btnLogin = document.querySelector('.btn-login');
    const btnPrimary = document.querySelector('.btn-primary');
    const btnSecondary = document.querySelector('.btn-secondary');

    btnDownload.addEventListener('click', function() {
        showToast('下载即将开始...');
    });

    btnLogin.addEventListener('click', function() {
        showToast('跳转到登录页面');
    });

    btnPrimary.addEventListener('click', function() {
        showToast('感谢您的关注！下载链接即将发送');
    });

    btnSecondary.addEventListener('click', function() {
        showToast('正在打开在线版本...');
    });

    // Toast notification
    function showToast(message) {
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: #1a1a1a;
            color: white;
            padding: 14px 28px;
            border-radius: 10px;
            font-size: 14px;
            font-weight: 500;
            z-index: 9999;
            opacity: 0;
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        `;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        }, 10);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(100px)';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // Smooth scroll for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navbar shadow on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 20) {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Parallax effect on hero background text
    const bgText = document.querySelector('.hero-bg-text');
    if (bgText) {
        window.addEventListener('scroll', function() {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                bgText.style.transform = `translateY(calc(-50% + ${scrolled * 0.3}px)) rotate(-15deg)`;
            }
        });
    }

    // Mascot tilt effect
    const mascot = document.querySelector('.mascot');
    if (mascot) {
        document.addEventListener('mousemove', function(e) {
            const rect = mascot.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const tiltX = (x - centerX) / 50;
            const tiltY = (y - centerY) / 50;
            
            mascot.style.transform = `perspective(1000px) rotateY(${tiltX}deg) rotateX(${-tiltY}deg)`;
        });

        document.addEventListener('mouseleave', function() {
            mascot.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
            mascot.style.transition = 'transform 0.5s ease';
            setTimeout(() => {
                mascot.style.transition = '';
            }, 500);
        });
    }
});
