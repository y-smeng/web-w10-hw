// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

// GAME STATE ---------------------------------------------------------
let chancesRemaining = 3;
let hasWon = false;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPassword);

const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  hide(lostView);
  hide(wonView);
  show(passwordView);
  passwordInput.value = '';
  passwordInput.focus();
}

function showWin() {
  hide(passwordView);
  hide(lostView);
  show(wonView);
}

function showLost() {
  hide(passwordView);
  hide(wonView);
  show(lostView);
  
  if (chancesRemaining > 0) {
    show(tryAgainButton);
    tryAgainButton.textContent = `Try again! (${chancesRemaining} chance${chancesRemaining > 1 ? 's' : ''} left)`;
  } else {
    hide(tryAgainButton);
  }
}

function handleCheck() {
  const enteredCode = parseInt(passwordInput.value);
  
  if (enteredCode === SECRET_CODE) {
    hasWon = true;
    saveToLocalStorage();
    showWin();
  } else {
    chancesRemaining--;
    saveToLocalStorage();
    
    if (chancesRemaining > 0) {
      instructionLabel.textContent = `Wrong code! You have ${chancesRemaining} chance${chancesRemaining > 1 ? 's' : ''} left.`;
    }
    
    showLost();
  }
  
  passwordInput.value = '';
}

function handleEnterPassword(event) {
  if (event.key === 'Enter') {
    handleCheck();
  }
}

// LOCAL STORAGE FUNCTIONS (BONUS) ---------------------------------------------------------
function saveToLocalStorage() {
  localStorage.setItem('chancesRemaining', chancesRemaining.toString());
  localStorage.setItem('hasWon', hasWon.toString());
}

function loadFromLocalStorage() {
  const storedChances = localStorage.getItem('chancesRemaining');
  const storedWon = localStorage.getItem('hasWon');
  
  if (storedChances !== null) {
    chancesRemaining = parseInt(storedChances);
  }
  
  if (storedWon !== null) {
    hasWon = storedWon === 'true';
  }
  
  if (hasWon) {
    showWin();
  } else if (chancesRemaining <= 0) {
    showLost();
  } else {
    if (chancesRemaining < 3) {
      instructionLabel.textContent = `Enter your code (You have ${chancesRemaining} chance${chancesRemaining > 1 ? 's' : ''} left!)`;
    }
  }
}

// MAIN   ---------------------------------------------------------
loadFromLocalStorage();