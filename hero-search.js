document.addEventListener('mousemove', (e) => {
    const visual = document.querySelector('.visual-box');
    if (!visual) return;

    // Calculăm poziția mouse-ului față de centrul ecranului
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;
    
    // Aplicăm rotația pe elementul vizual
    visual.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});