// console.log("Webpack configured successfully");

import "./css/styles.css"

import HashMap from "./js/data/HashMap"

// let image = document.createElement("img");
// image.classList.add("image", "image-3");
// image.alt = "Crow 3"
// image.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Corvus_corone_-near_Canford_Cliffs%2C_Poole%2C_England-8.jpg/500px-Corvus_corone_-near_Canford_Cliffs%2C_Poole%2C_England-8.jpg";

// document.getElementsByTagName("body")[0].appendChild(image);

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
// test.set("cherry", "red");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log(test.get("apple"));
console.log(test.get("banana"));
// console.log(test.get("cherry"));

console.log(test.length());
// test.clear();
// console.log(test.length());

console.log(test.keys());
console.log(test.values());
console.log(test.entries());
