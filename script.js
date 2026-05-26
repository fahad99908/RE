const openBtn = document.getElementById('open');
const closeBtn = document.getElementById('close');
const envelopeWrapper = document.querySelector('.envelope-wrapper');
const heartsContainer = document.querySelector('.hearts');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️'; 
    
    heart.style.left = Math.random() * 200 + 40 + 'px';
    
    const xMove = (Math.random() * 100 - 50) + 'px';
    heart.style.setProperty('--x-move', xMove);
    
    heart.style.fontSize = Math.random() * 15 + 15 + 'px';
    heart.style.animationDelay = Math.random() * 0.5 + 's';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2500);
}

openBtn.addEventListener('click', () => {
    envelopeWrapper.classList.add('open');
    for (let i = 0; i < 12; i++) {
        createHeart();
    }
});

closeBtn.addEventListener('click', () => {
    envelopeWrapper.classList.remove('open');
    heartsContainer.innerHTML = '';
});