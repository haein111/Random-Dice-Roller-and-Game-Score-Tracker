const scoreTracker = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
};

// roll dice and get random number from 1-6
function rollDice() {
  const roll = Math.floor(Math.random() * 6) + 1;
  scoreTracker[roll]++;
  console.log(`You rolled a ${roll}`);
}

function displayScore() {
  for (roll in scoreTracker) {
    console.log(`${roll}: ${scoreTracker[roll]} times`);
  }
}

// simulating dice rolls
for (let i = 0; i < 100000; i++) {
  rollDice();
}

// display final score
displayScore();
