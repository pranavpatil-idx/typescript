// function greet(name: string){
//     return `Hi ${name}`;
// }

// greet("Pranav")

// default parameter
// function sqaure(num: number = 50){
//     return num*num;
// }

// square();
// sqaure(3);

// const create = (person: String, age: number, isFunny: boolean) => {}

// create("Pranav", 22, true)

// function math (num: number) : number {
//     return num*num;
// }

// math(2);

// arrow functions
// const add = (x: number, y: number) : number => {
//     return x+y;
// }

// add(4,5);

// anonymous function
// const colors = ['red', 'green', 'yellow']
// colors.map(color => {
//     return color.toUpperCase();
// })

// function newest (msg: string) {
//     console.log(msg);
// }

// never keyword
// function create (msg: string): never {
//     throw(msg);
// }

// function gameLoop(): never{
//     while(true){
//         console.log("Game Loop is Running")
//     }
// }

// Exercise

// function twoFer(name: string = 'You'): string{
//     return `One for ${name}, one for me`
// }

// twoFer()
// twoFer("Elton")

// function isLeapYear(year: number) : boolean {
//     if( (year%4===0 && year%100 !=0) || (year%400===0)){
//         return true;
//     } else {
//         return false;
//     }
// }

// isLeapYear(2012)
// isLeapYear(2013)