
let title = document.getElementById("title");
let box = document.querySelector(".box");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {             // yha btn ke liye function creat kiya dekh
    title.innerText = "JavaScript DOM 🔥";             // yha title ko change krvaya 
    title.style.color = "yellow";                        // totly yha btn function chlake title chnage kiya ok!
});

box.addEventListener("click", function () {
    box.style.backgroundColor = "red";
    box.innerText = "Clicked 😎";
});
