// typeof operator means type narrowing

// function triple(value: string | number){
//     if(typeof value === "string"){
//         return value.repeat(3);
//     }
//     return value*3;
// }

// console.log(triple("Hello"));

// Truthiness Gaurd - falsy or truthy

// const element = document.getElementById("btn")
// if(element){
//     element;
// } else {
//     element;
// }

// const printWords = (Words: string | null) => {
//     if(Words){ 
//         console.log(Words)
//     } else {
//         Words
//         console.log("No words Provided") 
//     }
// }

// printWords("Hello!!!")

// Equality Narrowing

// function demo(x: string | number, y: string | boolean) {
//     if(x===y){
//         x.toUpperCase();
//     }
// }

// console.log(demo(3,true))

// in operator

// interface Movie {
//     title: string,
//     duration: number
// }

// interface Show {
//     title: string,
//     numofEp: number,
//     totalDuration: number
// }

// function getRuntime(media: Movie | Show) {
//     if("numofEp" in media){
//         return media.numofEp * media.totalDuration
//     }
//     return media.duration;
// }

// console.log(getRuntime({title:"Ghatak", duration: 150}));
// console.log(getRuntime({title:"GOT", numofEp: 50, totalDuration: 45}));

// instanceof type narrowing

// function printDate(date: string | Date) {
//     if(date instanceof Date){
//         console.log(date.toUTCString());
//     } else {
//         const d = console.log(new Date(date));
//     }
// }

// console.log(printDate("05-01-2026"))

// class User {
//     constructor(public userName: String){}
// }

// class Company{
//     constructor(public name: String) {}
// }

// function printName(entity: User | Company){
//     if(entity instanceof User){
//         entity
//     } else {
//         entity
//     }
// }

// Type Predicate

// interface Cat {
//     name: string,
//     numLives: string
// }

// interface Dog {
//     name: String,
//     breed: String
// }

// function isCat(animal: Cat | Dog): animal is Cat {
//     return (animal as Cat).numLives !== undefined
// }

// function makeNoise(animal: Cat | Dog) {
//     if(isCat(animal)){
//         animal
//     } else {
//         animal
//     }
// }

// Discriminated Unions

// interface Cow {
//     name: string;
//     weight: number;
//     age: number;
//     kind: "cow"
// }

// interface Chicken {
//     name: string;
//     weight: number;
//     age: number;
//     kind: "chicken"
// }

// interface Sheep {
//     name: string;
//     weight: number;
//     age: number;
//     kind: "sheep"
// }

// type FarmAnimal = Cow | Chicken | Sheep;

// function getAnimalSound(animal: FarmAnimal) {
//     switch(animal.kind){
//         case "chicken":
//             return "Cookdoocoo!";
//         case "cow":
//             return "Mooooooooo!";
//         case "sheep":
//             return "Baaaaahhhh!";
//         default: 
//         const _exhaustiveCheck: never = animal // use of never keyword for exhaustiveness check
//     }
// }

// const Josh: Cow = {
//     name: "Josh",
//     weight: 50,
//     age: 4,
//     kind: "cow"
// }

// const Stuart: Chicken = {
//     name: "Josh",
//     weight: 50,
//     age: 4,
//     kind: "chicken"
// }

// console.log(getAnimalSound(Josh))
// console.log(getAnimalSound(Stuart))