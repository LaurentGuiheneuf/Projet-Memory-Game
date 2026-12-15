const cards = [
    'https://fastly.picsum.photos/id/1025/100/100.jpg?hmac=gIDtnmmvZAgd0mKKppIJNSlv8CBm71r24zYUNr9IH4o', 
    'https://fastly.picsum.photos/id/1066/100/100.jpg?hmac=dtf6dI6uEvLW11u0uuHpuWl5v-ygfs_KCamXNKxtgbg',
    'https://fastly.picsum.photos/id/251/100/100.jpg?hmac=NOivxNvPty1cMHaYpXgYdnRvOHA2B9ZIMo0fVZlcSRU',
    'https://fastly.picsum.photos/id/859/100/100.jpg?hmac=6QkQ5r5_o7xGLBIk04B6BGnYhczjRVVUHfgwEZBCtyk',
    'https://fastly.picsum.photos/id/132/100/100.jpg?hmac=Ka6I_2m8eRX-YGlrJi6hIR-P8dT4S6oADIsMr0p-nd8',
    'https://fastly.picsum.photos/id/830/100/100.jpg?hmac=OR3tgiXGeiyB2_hcTonA43nlYWGy8qXPBuKWIu114so',
    'https://fastly.picsum.photos/id/530/100/100.jpg?hmac=cLtqcAXCzcFwdAvBn7UYfcynkkr1yhEeIWxiNo-nAnc',
    'https://fastly.picsum.photos/id/659/100/100.jpg?hmac=_nCWkAH7aPLDVKd5cp3ZnVBkduo58ox-zDulNuKlwl4'
  ];
let nbCoupsJoues=0;

const gameBoard=document.getElementById('game-board');
const timerDisplay=document.getElementById('timer');
let selectedCards=[];
let isCheckingCards = false;
let gameStartTime = null;
let timerInterval = null;

function updateTimer(){
    const elapsedSeconds = Math.floor((Date.now() - gameStartTime) / 1000);
    const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
    const seconds = String(elapsedSeconds % 60).padStart(2, '0');
    timerDisplay.textContent = `${minutes}:${seconds}`;
}

function startTimer(){
    if(gameStartTime !== null){
        return;
    }

    gameStartTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

function createCard(CardUrl) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.value = CardUrl;
    const cardContent = document.createElement('img');
    cardContent.classList.add('card-content');
    cardContent.src = `${CardUrl}`;    
    card.appendChild(cardContent);
    card.addEventListener('click', onCardClick);
    return card;
  }

function duplicateArray(arraySimple) {
    let arrayDouble = [];
    arrayDouble.push(...arraySimple);
    arrayDouble.push(...arraySimple);
      return arrayDouble;
  }

function shuffleArray(arrayToshuffle){
    const arrayShuffled = arrayToshuffle.sort(() => 0.5 - Math.random());
    return arrayShuffled;
}

//Mélanger le tableau
let allCards = duplicateArray(cards);
allCards = shuffleArray(allCards);
allCards.forEach(card => {
    const cardHtml = createCard(card);
    gameBoard.appendChild(cardHtml);
});

function onCardClick(e){
    const card = e.currentTarget;
    if(isCheckingCards || card.classList.contains('matched') || selectedCards.includes(card)){
        return;
    }

    startTimer();
    card.classList.add('flip');
    
    selectedCards.push(card);
    if(selectedCards.length === 2){
        isCheckingCards = true;
        setTimeout(() => {
            nbCoupsJoues++;
            if(selectedCards[0].dataset.value == selectedCards[1].dataset.value){
                //on a trouvé une paire
                selectedCards[0].classList.add("matched");
                selectedCards[1].classList.add("matched");
                selectedCards[0].removeEventListener('click', onCardClick);
                selectedCards[1].removeEventListener('click', onCardClick);
                const allCardNotFinded = document.querySelectorAll('.card:not(.matched)');
                if (allCardNotFinded.length === 0) {
                    clearInterval(timerInterval);
                    updateTimer();
                    alert(`Bravo, vous avez gagné en ${nbCoupsJoues} coups et en ${timerDisplay.textContent} min:sec !`);
                }
            }
            else{
                //on s'est trompé
                
                    selectedCards[0].classList.remove("flip");
                    selectedCards[1].classList.remove("flip");
            }
            selectedCards = [];
            isCheckingCards = false;
        }, 1000)
    }
}