/*document.querySelector('.btn').addEventListener('click', function() {
    alert("CV Download karne ka link abhi add karna hai!");
});*/
const hero = document.querySelector('.hero');
const content = document.querySelector('.hero-content');

hero.addEventListener('mousemove', (e) => {
    // Mouse ki position screen ke hisaab se nikalna
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;

    // Rotate karna
    content.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Jab mouse hataye toh wapas seedha ho jaye
hero.addEventListener('mouseleave', () => {
    content.style.transform = `rotateY(0deg) rotateX(0deg)`;
});