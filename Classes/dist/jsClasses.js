"use strict";

// simple class

// class Player {
//     taunt(){
//         console.log("Yesssssssssss")
//     }
// }

// const player1 = new Player();
// player1.taunt();

// const player2 = new Player();
// player2.taunt()

// constructors

// class Player {
//     static description = "Player In a Game"
//     #score = 0;
//     #numLives = 10;
//     constructor(first, last){
//         this.first = first
//         this.last = last
//         this.#secret()
//     } 
//     static randomPlayer(){
//         return new Player("Rehan", "Beg")
//     }
//     get fullName(){
//         return `${this.first} ${this.last}`
//     }
//     set fullName(newName){
//         const [first, last] = newName.split(" ");
//         this.first = first;
//         this.last = last;
//     }
//     get score () {
//         return this.#score
//     }
//     set score(newScore){
//         if(newScore<0){
//             throw new Error("Score must be Positive!")
//         }
//         this.#score = newScore
//     }
//     updateScore(newScore){
//         this.#score = newScore
//     }
//     taunt(){
//         console.log("Yesssssssssss")
//     }
//     loseLifes() {
//         this.#numLives -= 1;
//     }
//     #secret(){
//         console.log("SECRET!!!")
//     }
// }

// const player1 = new Player("Cristiano","Ronaldo");
// player1.taunt();
// console.log(player1.first);
// console.log(player1.last)
// console.log(player1.numLives)
// player1.loseLifes()
// console.log(player1.numLives)
// console.log(player1.getScore())
// console.log(player1.updateScore(25))
// console.log(player1.getScore())
// console.log(player1.fullName)
// console.log(player1.score)
// player1.score = 20
// console.log(player1.score)

// console.log(player1.fullName)
// player1.fullName = "Pranav Patil"
// console.log(player1.fullName)

// const player2 = new Player();
// player2.taunt()

// Inheritance

// class AdminPlayer extends Player {
//     isAdmin = true;
// }
// const admin = new AdminPlayer();

// super

// class AdminPlayer extends Player {
//     constructor(first, last, powers){
//         super(first,last)
//         this.powers = powers
//     }
//     isAdmin = true;
// }
// const admin = new AdminPlayer("Sujay","Patil",["Run","Strength"]);