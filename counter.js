let current = document.querySelector("#currentScore");
let highest = document.querySelector("#highScore");
let clickButton = document.querySelector('#clickButton');
let startButton = document.querySelector('#startButton');
let resetButton = document.querySelector('#resetButton');
let time = document.querySelector('#timer');
let message = document.querySelector("#statusMessage");
let video=document.querySelector(".video");
let onesecond=document.querySelector(".onesecond");

let countdown;
let score = 0;
let highScore;

let value = localStorage.getItem("Highest");

if (value !== null) {
    highScore = value;
} else {
    highScore = 0;
}
highest.innerText = highScore;

function startGame(){
    startButton.disabled=true;
    onesecond.textContent="Click Me!"; //2. "Click Me!" Message Flashes on Start
    let second=setTimeout(()=>{
        onesecond.textContent="";
        clearInterval(second);
    },1000);
    // video.style.display="none";
    message.innerText="Game in progress... Click fast!";
    clickButton.disabled = false;
    score = 0;
    current.innerText = 0;

    let count = 10;
    time.innerText = count;

    clearInterval(countdown);

    countdown = setInterval(() => {
        count--;
        time.innerHTML = count;
        if (count <= 0) {
            clearInterval(countdown);
            clickButton.disabled = true;
            if (score > highScore) {
                localStorage.setItem("Highest", score);
                highest.innerText = score;
                highScore = score;
                message.innerText=`🎉 New High Score: ${highScore}! Amazing`;
                document.body.style.background = 'gold';  //6. Confetti on New High Score
                setTimeout(()=>{
                    document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                },1000)
                // video.style.display="flex";
            }
            else{
                message.innerText=`Game Over! Your score: ${score}`;
            }
            startButton.disabled=false;
            let cps=score/10;  //4. Show Clicks Per Second (CPS)
            onesecond.innerText=`You clicked ${cps} times per second!`;
            startButton.innerText="Play Again";  //5. Start Button Says "Play Again" After Game
        }
    }, 1000);
}

function clearFunction(){
    clickButton.style.transform = 'scale(1.1)'; //3. Button Grows When You Click
    setTimeout(()=>{
        clickButton.style.transform = 'scale(1)';
    },100)
    score++;
    current.innerText = score;
    if(score>20){   // 1. Click Counter Turns Red When > 20
        current.style.color="red";
    }
    else{
        current.style.color="white";
    }
}

startButton.addEventListener('click',startGame);

clickButton.addEventListener('click',clearFunction);

resetButton.addEventListener('click',()=>{
    highScore=0;
    highest.innerText = highScore;
    localStorage.removeItem("Highest");
    video.style.display="none";
})