document.getElementById('mobile-menu').addEventListener('click', function() {
    const nav = document.getElementById('nav-menu');
    if (nav.style.display === 'block') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'block';
    }
});