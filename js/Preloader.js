window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    const mainContent = document.querySelector('.max-w-screen-xl');

    mainContent.style.opacity = '0';
    mainContent.style.transition = 'opacity 0.8s ease-in-out';

    preloader.style.display = 'none';
    mainContent.style.opacity = '1';
});
