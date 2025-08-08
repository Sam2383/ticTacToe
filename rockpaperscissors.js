class Player {
  constructor(name, move) {
    this.name = name;
    this.move = move;
  }
}

class ComputerPlayer extends Player {
  constructor() {
    const moves = ["r", "p", "s"];
    const move = moves[Math.floor(Math.random() * moves.length)];
    super("Computer", move);
  }
}

class HumanPlayer extends Player {
  constructor(name, move) {
    super(name, move);
  }
}

class Game {
  constructor(player, computer, rounds) {
    this.human = player;
    this.computer = computer;
    this.rounds = rounds;
  }

  play() {
    let currentRound = 1;
    while (currentRound <= this.rounds) {
      
      if (this.human.move === this.computer.move) {
        console.log("DRAW!");
        if (currentRound == 5) {
          console.log(`Thats been ${this.rounds} rounds, Game over`)
          break
        }
        this.human.move = readlineSync.question("Choose a move (r,p,s) ");
      } else if (
        (this.human.move === "r" && this.computer.move === "s") ||
        (this.human.move === "p" && this.computer.move === "r") ||
        (this.human.move === "s" && this.computer.move === "p")
      ) {
        console.log("Player win!");
        if (currentRound == 5) {
          console.log(`Thats been ${this.rounds} rounds, Game over`)
          break
        }
        this.human.move = readlineSync.question("New game, Choose a move (r,p,s) ");
        
      } else {
        console.log("Computer wins!");
        if (currentRound == 5) {
          console.log(`Thats been ${this.rounds} rounds, Game over`)
          break
        }
        this.human.move = readlineSync.question("New game, Choose a move (r,p,s) ");
        
      }
      currentRound++;
    }
  }
}

const readlineSync = require("readline-sync");

playerName = readlineSync.question(
  "Weclome to rock, paper, scissors, input your name "
);
rounds = readlineSync.question("Choose no. of rounds ");

playerMove = readlineSync.question("Choose a move (r,p,s) ");

human = new HumanPlayer(playerName, playerMove);
computer = new ComputerPlayer();

game = new Game(human, computer, rounds);
game.play();
