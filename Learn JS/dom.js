// Select all <li> elements and print their text using a loop.

const { keyIn } = require("readline-sync")

document.addEventListener("DOMContentLoaded", () => {
    const lis = document.querySelectorAll("li");

    for (const li of lis) {
        console.log(li.textContent);
    }
});

let img = document.querySelector("img");
console.log(img.getAttribute("src"));





document.addEventListener("DOMContentLoaded", () => {
    let inp = document.querySelector("input");

    inp.addEventListener("input", function(dets) {
        if (dets.data !== null) {
            console.log(dets.data);
        }
    });
})

let h1 = document.querySelector("h1");
window.addEventListener("keydown", function(dets){
     h1.textContent = dets.key;
})

let ua = document.querySelector("ul")

ul.addEventListener("click", function(){
     alert("CLICKED");
})


let ud = document.querySelector("ul")

ul.addEventListener("click", function(dets){
     console.log(dets.target);
})

let ul = document.querySelector("ul")

ul.addEventListener("click", function(dets){
     dets.target.style.textDecoration = "line-through"
})


let a = document.querySelector(".a");
let b = document.querySelector(".b");
let c = document.querySelector(".c");
let btn = document.querySelector("button");

btn.addEventListener("click", function(){
     console.log("button clicked")
})
