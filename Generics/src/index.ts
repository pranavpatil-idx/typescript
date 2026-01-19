// Built-in Generics
// const num: number[] = []
// const ans: Array<number> = []
// const Name: Array<string> = []

// QuerySelector is a generic Function

// const input = document.querySelector<HTMLInputElement>("#username")!;
// console.dir(input)
// input.value = "Namaste!"

// const button = document.querySelector<HTMLButtonElement>(".btn")!;

// Generic examples

// interface Cat{
//     color: string,
//     breed: string,
//     age: number
// }

// function identity<T>(item: T): T {
//     return item;
// }

// identity<number>(58)
// identity<Cat>({color: "Black", breed: "Persian", age: 78})

// function getRandomElement<T>(list: T[]) : T {
//     const randomIdx = Math.floor(Math.random() * list.length);
//     return list[randomIdx];
// }

// console.log(getRandomElement<string>(["a","b","c","d"]))
// console.log(getRandomElement<number>([1,2,3,4,5]))

// getRandomElement([1,2,3,4])
// getRandomElement(["A","B","C","D"])

// Generics with multiple Types

// function merge<T,U> (object1:T, object2:U){
//     return{
//         ...object1,
//         ...object2
//     }
// }

// console.log(merge<{name: string},{age: number}>({name: "Pranav"},{age: 22}))
// console.log(merge({name: "Pranav"},{age: 22}));

// Adding type constraint to generics

// interface Lengthy {
//     length: number;
// }

// function printLength<T extends Lengthy>(thing: T) {
//     return thing.length * 2;
// }

// function printLength(thing: Lengthy) {
//     return thing.length * 2;
// }

// printLength("ABC")
// printLength(34840)

// Default value to generics

// function makeEmptyArray<T = number>(): T[]{
//     return [];
// }

// const arr = makeEmptyArray();
// const string = makeEmptyArray<string>()
// const bool = makeEmptyArray<boolean>()

// Generic Classes

// interface Song {
//     title: string,
//     artist: string
// }

// interface Video {
//     title: string,
//     creator: string,
//     resolution: string
// }

// class VideoPlaylist {
//     public videos: Video[] = []
// }

// class SongPlaylist{
//     public songs: Song[] = []
// }

// class Playlist<T> {
//     public queue: T[] = []
//     add(el: T){
//         this.queue.push(el);
//     }
// }

// const song = new Playlist<Song>()
// song.add({title: "Happier", artist: "Alan Walker"})
// console.log(song)

// const video = new Playlist<Video>()
// video.add({title: "Melody", creator: "Max Halton", resolution: "4k"})
// console.log(video)