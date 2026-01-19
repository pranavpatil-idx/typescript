// interfaces in typescript

// interface Point {
//     x: number,
//     y: number
// }

// let math:  Point = { x: 45, y: 7}

// interface with readonly and optional properties

// interface Person {
//     readonly id: number
//     name: string,
//     age: number,
//     nickname?: string
// }

// let person: Person = { name: "Pranav", age: 22, id: 203840};

// interface methods

// interface Person {
//     readonly id: number
//     name: string,
//     age: number,
//     nickname?: string
    // sayHello: () => string 
//     sayHello() : string
// }

// let person: Person = { 
//     name: "Pranav", 
//     age: 22, 
//     id: 203840,
//     sayHello: () => {
//         return `Hello Pranav!`
//     },
// };

// console.log(person)

// interface method with parameters

// interface Product {
//     name: string,
//     price: number,
//     applyDiscount(discount: number) : number
// }

// const order: Product = {
//     name: "Tshirt",
//     price: 999,
//     applyDiscount(amount : number) {
//         const newPrice = this.price * (1-amount);
//         this.price = newPrice
//         return this.price
//     }
// }

// console.log(order.applyDiscount(0.4))

// interface adding

// interface dog {
//     name: string,
//     age: number
// }

// interface dog {
//     breed: string
// }

// const dogName: dog = {
//     name: "Tom",
//     age: 5,
//     breed: "Husky"
// }

// interface extending properties

// 1

// interface ServiceDog extends dog {
//     job: "Guide Dog" | "Bomb Difuser" | "Drug Sniffer"
// }

// const serviceDogName: ServiceDog = {
//     job: "Bomb Difuser",
//     name: "Roxy",
//     age: 3,
//     breed: "German Shepherd"
// }

// 2

// interface Person {
//     name: string
// }

// interface Employee {
//     readonly id: number
//     email: string
// }

// interface Engineer extends Person, Employee {
//     level: String,
//     Skills: string[]
// }

// const engineerName: Engineer = {
//     level: "L3",
//     Skills: ["JS","TS", "C++"],
//     name: "Satish",
//     id: 234,
//     email: "Satish@gmail.com"
// }

// console.log(engineerName)

// interfaces vs type aliases 

// type dog = {
//     name: string
// }

// type dog = {
//     age: number
// }

// interface dog {
//     name: string
// }

// interface dog {
//     age: number
// }

// extend

// type aliases
// type dog = {
//     name: string,
// }

// type cat = dog & {
//     age: number
// }

// const dogandcat: cat = {
//     name: "Sher",
//     age: 39
// }

// interface

// interface Name {
//     name: string
// }

// interface Person extends Name {
//     age: number
// }

// const nameandperson: Person = {
//     name: "Pranav",
//     age: 22
// }