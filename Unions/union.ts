// unions

// var ans: string | number = 25
// ans = "Pranav"

// type Point = {
//     x: number,
//     y: number
// }

// type Loc = {
//     lat: number
//     long: number
// }

// var coordinates: Point | Loc = {x: 23, y: 240}
// coordinates = { lat: 203.211, long: 332.202 }

// Union Types with functions

// const getName = (age: number | string) => {
//     console.log(`You age is ${age}`);
// }

// getName(34);

// Union - Narrowing the type

// const calculate = (price: number | string, tax: number) => {
//     if(typeof price === "string"){
//         price = parseFloat(price.replace("$",""));
//     } 
//     return price * tax;
// }

// calculate(50, 2);

// Union - array

// const res: any[] = []

// const made: (number | string) [] = [1,2,3,4,5,"ABC","XYZ"]

// const coords: (Point | Loc)[] = []
// coords.push({ lat: 2930.2020, long: 292.300})
// coords.push({x: 45, y: 7});

// console.log(coords);

// Union - literals

// const mood = (answer: "Happy" | "Sad" | "Angry") => {
//     console.log(`Today my mood is ${answer}`);
// }

// mood("Angry");

// type week = 
//     "Monday" |
//     "Tuesday" |
//     "Wednesday" | 
//     "Thursday" |
//     "Friday" | 
//     "Saturday" | 
//     "Sunday"

// let day: string = Thursday
// let day:  week = "Thursday"
// console.log(day);

// Exercise

// 1

// let highScore: number | boolean = 23

// 2

// let stuff: number[] | string[] = ["Hello"]

// 3

// type SkillLevel = 
//     "Beginner" | "Intermediate" | "Advanced" | "Expert"

// 4

// type SkiSchoolStudent = {
//     name: string,
//     age: number,
//     sport: "Ski" | "SnowBoard",
//     level : SkillLevel
// }

// 5

// type RGB = {
//     r: number,
//     g: number,
//     b: number
// }

// type HSL = {
//     h: number,
//     s: number,
//     l: number
// }

// const color: (RGB | HSL) [] = []
// color.push({r: 2, g: 4, b:6})
// color.push({h: 2, s: 4, l:6})

// console.log(color)

// 6

// const greet = (person: string | string []) => {
//     if(typeof person === 'string'){
//         console.log(`Hello, ${person}`)
//     } else {
//         for(let p of person) {
//             console.log(`Hello, ${person}`)
//         }
//     }
// }

// greet(["Pranav","Sujay","Kishor"])
// greet("Pranav")