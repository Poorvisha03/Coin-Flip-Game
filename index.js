
let score = JSON.parse(localStorage.getItem('score')) || {wins : 0 , losses : 0};
updateScore();

function playgame(guess){
    
    const choice = ['head','tail'];
    let computerIndex = Math.floor(Math.random() * choice.length);
    let computerMove = choice[computerIndex];
    let result;

    if (computerMove === guess){
        
        score.wins += 1;
        result = 'You Win!'    
    }else{
        result = 'You Lose!'
        score.losses += 1;
            
        }
    
    
    
    localStorage.setItem('score',JSON.stringify(score));

    updateScore();
    document.querySelector('.js-result').innerHTML = result;
    document.querySelector('.js-move').innerHTML =
    `YOUR CHOICE<img src="coin_images/${guess}.png" class = 'move-icon move1'>
    <img src="coin_images/${computerMove}.png" class = 'move-icon move2'> COMPUTER`;

    
}
function updateScore(){
    document.querySelector('.js-score')
    .innerHTML = ` wins : ${score.wins}, Losses : ${score.losses}`; 
}

const confirmMsg = document.querySelector('.js-reset-confirmation')
document.addEventListener('keydown',(event) => {
    if (event.key === 'Backspace'){
        confirmMsg.innerHTML = `
        Are you sure you want to reset the score?
        <button class = 'js-yes-btn'>Yes</button>
        <button class = 'js-no-btn'>No</button> `
        
        document.querySelector('.js-yes-btn').addEventListener('click',() => {
            score = {
            wins : 0,
            losses : 0
            };
            updateScore();
            confirmMsg.innerHTML = '';
        });
            document.querySelector('.js-no-btn').addEventListener('click',() => { 
            confirmMsg.innerHTML = '';
        });
    }
});

document.querySelector('.js-reset-btn').addEventListener('click',() => {
score = {
    wins : 0,
    losses : 0
    };
    updateScore();
});


