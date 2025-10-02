// console.log("Webpack configured successfully");

import "./css/styles.css"

import HashMap from "./js/data/HashMap"

// let image = document.createElement("img");
// image.classList.add("image", "image-3");
// image.alt = "Crow 3"
// image.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Corvus_corone_-near_Canford_Cliffs%2C_Poole%2C_England-8.jpg/500px-Corvus_corone_-near_Canford_Cliffs%2C_Poole%2C_England-8.jpg";

// document.getElementsByTagName("body")[0].appendChild(image);

let hashMap = new HashMap(16, 0.75);

console.log(hashMap.hash("Alice"));
console.log(hashMap.hash("Bob"));
console.log(hashMap.hash("Charlotte"));
