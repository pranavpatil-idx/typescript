// class Player {
//     readonly first: string;
//     readonly last: string;
//     private score: number = 0;

//     constructor(first:string, last:string){
//         this.first = first
//         this.last = last
//     }
//     private secretMethod(){
//         console.log("Secret Method!!!")
//     }
// }

// const personName = new Player("Pranav", "Patil")
// personName.first = "Sujay"
// personName.score = 23
// personName.secretMethod()

// shortcut method to declare class

// class Player {
// private score: number = 0;

//   constructor(
// public first: string,
// public last: string,
// private _score: number = 0
// protected _score: number = 0
//   ) {}

//   private secretMethod(): void {
//     console.log("Secret Method!!!");
//   }

//   get fullName() {
//     return `${this.first} ${this.last}`;
//   }

//   get score(): number {
//     return this._score;
//   }

//   set score(newScore) {
//     if (newScore < 0) {
//       throw new Error("Score is negative");
//     }
//     this._score = newScore;
//   }
// }

// class SuperPlayer extends Player {
//     isAdmin: boolean = true;
//     maxScore(){
//         this._score = 9403;
//     }
// }

// const playerName = new Player("Pranav", "Patil");
// playerName.fullName;
// playerName.score;
// playerName.score = 9;

// classes and interfaces

// interface Colorful {
//     color: string
// }

// interface Printable {
//     print(): void;
// }

// class Bike implements Colorful {
//     constructor(public color: string) {}
// }

// class Jacket implements Colorful {
//     constructor(public brandname: string,public color: string) {}
//     print(){
//         console.log(`${this.color} - ${this.brandname} jacket`)
//     }
// }

// const Bike1 = new Bike("Red")
// const Jacket1 = new Jacket("Prada","Black")

// Abstract Classes

// abstract class Employee {
//   constructor(public first: string, public last: string) {}
//   abstract getPay(): number;
//   greet() {
//     console.log("Hello");
//   }
// }

// class FullTimeEmployee extends Employee {
//   constructor(first: string, last: string, private salary: number) {
//     super(first,last)
//   }
//   getPay(): number {
//     return this.salary
//   }
// }

// class PartTimeEmployee extends Employee {
//     constructor(first: string, last: string, private hourlyRate: number, private hoursWorked: number){
//         super(first,last)
//     }

//     getPay(): number {
//         return this.hourlyRate * this.hoursWorked
//     }
// }


// const Pranav = new FullTimeEmployee("Pranav","Patil",50000)
// console.log(Pranav.getPay())

// const Rehan = new PartTimeEmployee("Rehan","Beg",25, 1000)
// console.log(Rehan.getPay())