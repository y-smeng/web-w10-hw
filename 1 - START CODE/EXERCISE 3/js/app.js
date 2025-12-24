const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  const cardColor = randomColor();
  
  const card = document.createElement('div');
  card.className = 'card';
  card.style.backgroundColor = cardColor;
  
  const description = document.createElement('p');
  description.textContent = 'Description';
  
  const cardFooter = document.createElement('div');
  cardFooter.className = 'card-footer';
  
  const removeButton = document.createElement('button');
  removeButton.textContent = 'Remove Card';
  
  removeButton.addEventListener('click', function() {
    card.remove();
  });

  cardFooter.appendChild(removeButton);
  card.appendChild(description);
  card.appendChild(cardFooter);
  
  const container = document.querySelector('.container');
  container.appendChild(card);
 
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);