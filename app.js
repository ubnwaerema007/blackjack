const resultMsg = document.getElementById('resultMsg');
const cardDisplay = document.getElementById('card');
const sumDisplay = document.getElementById('sum');
const startBtn = document.getElementById('startGame');
const newCardBtn = document.getElementById('newCard');
const rewardMsg = document.getElementById('rewardMsg');
const resetBtn = document.getElementById('reset');

let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;


const randomNumber = () => {
  let randomNum = Math.floor(Math.random() * 13) + 1;

  if(randomNum > 10) {
    return 10;
  } else if (randomNum === 1){
    return 11;
  } else {
    return randomNum;
  }
}

const startGame = () => {
  if (isAlive || hasBlackJack || sum > 21) return;

  isAlive = true;

  let firstCard = randomNumber();
  let secondCard = randomNumber();
  
  cards.push(firstCard, secondCard);
  renderGame();
  
  startBtn.classList.add('hidden');
  resetBtn.classList.remove('hidden');
}

const renderGame = () => {
  let result = '';
  cardDisplay.textContent = cards.join(' ');
  
  // Recalculate the total every time
  sum = cards.reduce((total, card) => total + card, 0);

  // Count Aces valued at 11
  let aceCount = cards.filter(card => card === 11).length;

  // Adjust Aces from 11 to 1 if necessary
  while (sum > 21 && aceCount) {
    sum -= 10;  
    aceCount--
  }

  if (sum < 21) {
    result = 'Do you want to draw a new card?'
  } else if (sum === 21) {
    result = 'You\'ve got Blackjack!';
    rewardMsg.textContent = 'Congrats! You won: $1000';
    hasBlackJack = true;
  } else {
    result = 'You\'re out of the game!';
    isAlive = false;
  }

  sumDisplay.textContent = sum;
  resultMsg.textContent = result;
}

const newCard = () => {
  if (isAlive && !hasBlackJack) {
    let card = randomNumber();
    sum += card; 
    cards.push(card);
    renderGame();
  } 
}

const reset = () => {
  cards = [];
  sum = 0;
  hasBlackJack = false;
  isAlive = false;
  resultMsg.textContent = 'Start a new Game'
  cardDisplay.textContent = '';
  sumDisplay.textContent = '';
  rewardMsg.textContent = 'Player Reward';
  startBtn.classList.remove('hidden');
  resetBtn.classList.add('hidden');
}

startBtn.addEventListener('click', startGame);
newCardBtn.addEventListener('click', newCard);
resetBtn.addEventListener('click', reset);