let boxes = document.querySelectorAll('.box');   
let reset = document.querySelector('#reset');   



boxes.forEach(function (box) 

     {

    box.addEventListener("click", function () {

        boxes.forEach(function (x) {
            x.style.backgroundColor = "#333";   
            x.innerText = "Box";                
        });

        box.style.backgroundColor = "green";
        box.innerText = "Active";

    });
     });


