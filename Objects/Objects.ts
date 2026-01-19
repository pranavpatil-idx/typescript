// function with an object type parameter 

// function printname (name: {firstName: string, lastName: string}) {
//     console.log(`${name.firstName} ${name.lastName}`)
// }

// printname({firstName: 'Pranav', lastName: 'Patil'})

// we can have variable where we use an object types
                                // object and object literals
// let coordinate: {x:number, y:number} = {x: 45, y: 25}

// we can use object as return type as well
// function randomCoordinate(): {x:number, y:number} {
//     return {x: Math.random(), y:Math.random()};
// }

// // printname({firstName: "Sujay", lastName:"Patil", age: 22})
// const answer = {firstName: "Sujay", lastName:"Patil", age: 22}
// printname(answer);

// object types and using it as alias

// type point = {
//     x: number,
//     y: number
// }

// let coordinate: point = {x: 34, y: 56}

// function randomCoordinate() : point {
//     return { x: Math.random(), y: Math.random() }
// }

// nested objects

// type Song = {
//     title: String,
//     artist: String,
//     numStream: number,
//     credits: {
//         producer: String,
//         writer: string
//     }
// }

// function findSong(song : Song) {
//     return song.numStream * 0.0033;
// }

// function printSong(song: Song){
//     return `${song.title} - ${song.artist}`
// }

// const realSong: Song = {
//     title: "Replay",
//     artist: "Iyaz",
//     numStream: 4958403,
//     credits: {
//         producer: "Pranav",
//         writer: "Pranav"
//     }
// }

// console.log(findSong(realSong));
// console.log(printSong(realSong));

// type User = {
//     readonly id: number;
//     userName: string;
// }

// const user: User = {
//     id: 1,
//     userName: "Pranav"
// }

// console.log(user);
// user.id = 123

// Intersection types

// type cat = {
//     age: number
// }

// type dog = {
//     breed: string
// }

// type CatDog = cat & dog

// const Tiger : CatDog = {
//     age: 5,
//     breed: "German"
// }

// console.log(Tiger);

// Exercise

// type Movie = {
//     readonly title: string,
//     originalTitle?: string,
//     director: string,
//     releaseYear: number,
//     boxOffice: {
//         budget: number,
//         grossUS: number,
//         grossWorldwide: number
//     }
// }

// const dune: Movie = {
//   title: "Dune",
//   originalTitle: "Dune Part One",
//   director: "Denis Villeneuve",
//   releaseYear: 2021,
//   boxOffice: {
//     budget: 165000000,
//     grossUS: 108327830,
//     grossWorldwide: 400671789,
//   },
// };

// const cats: Movie = {
//   title: "Cats",
//   director: "Tom Hooper",
//   releaseYear: 2019,
//   boxOffice: {
//     budget: 95000000,
//     grossUS: 27166770,
//     grossWorldwide: 73833348,
//   },
// };

// function getProfit(movie: Movie) : number{
//     return movie.boxOffice.grossWorldwide - movie.boxOffice.budget
// }

// console.log(getProfit(cats));