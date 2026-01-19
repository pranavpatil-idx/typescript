import { add, sample as randomSample, pi } from "./calculations.js";
import User, { userHelper } from "./user.js";
const sample = 123;
console.log(add(1, 2));
console.log(randomSample([1, 2, 3, 4, 5]));
console.log(pi);
console.log(User);
console.log(userHelper());
console.log(sample);
