"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
// axios
// .get<User>("https://jsonplaceholder.typicode.com/users/1")
// .then( (res) => {
//     console.log("Hello!!!")
// const { data } = res
// data
//     printUser(res.data)
// })
// .catch((e) => {
//     console.log("Error", e);
// })
axios_1.default
    .get("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
    console.log("Hello!!!");
    res.data.forEach(printUser);
})
    .catch((e) => {
    console.log("Error", e);
});
function printUser(data) {
    console.log(data.name);
    console.log(data.phone);
    console.log(data.email);
}
