const mikuUrl = "assets/miku run.png";
const sfxUrl = "assets/miku dayo.mp3";
const bgmUrl = "assets/bgm.mp3"; 

const bgm = new Audio(bgmUrl);
bgm.loop = true; 
bgm.volume = 0.3; 

const sfxBase = new Audio(sfxUrl);
sfxBase.volume = 0.6;

let isMusicPlaying = false;

function spawnMiku() {
    if (!isMusicPlaying) {
        bgm.play().catch(error => console.log("Waiting"));
        isMusicPlaying = true;
    }

    const sfxClone = sfxBase.cloneNode(); 
    sfxClone.volume = sfxBase.volume;
    sfxClone.play();

    const img = document.createElement('img');
    img.src = mikuUrl;
    img.classList.add('miku-img');

    const randomY = Math.floor(Math.random() * 70) + 10;
    img.style.top = randomY + '%';

    const direction = Math.random() > 0.5 ? 'right' : 'left';
    const duration = (Math.random() * 2 + 2) + 's';
    
    img.style.animationDuration = duration;

    if (direction === 'right') {
        img.style.animationName = 'slideRight';
    } else {
        img.style.animationName = 'slideLeft';
    }

    document.body.appendChild(img);

    setTimeout(() => {
        img.remove();
    }, 4500);
}