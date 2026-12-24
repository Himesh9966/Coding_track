// setTimeout(function(){
//     console.log("Yupp");
// }, 4000);



// let count = 11;

// let int = setInterval(function() {
//     if (count >= 1) {
//         count--;
//         console.log(count);
//     }
//     else {
//         clearInterval(int);
//     }
// },1000)


let count = 0;
let progressBar = document.querySelector("#progress-bar");
let per = document.querySelector("#percentage");
let progress = setInterval(function() {
    if (count <= 99) {
        count++;
        progressBar.style.width = `${count}%`;
        per.textContent = `${count}%`;
    }
    else {
        clearInterval(progress);
        document.querySelector("#status").textContent = "Downloaded."
    }
}, 50)



// let progressper = setInterval(function() {
//     if (count <= 99) {
//         count++;

//     }
//     else {
//         clearInterval(progressper);
//     }
// })