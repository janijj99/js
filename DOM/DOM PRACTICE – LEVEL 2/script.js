
let nameinput = document.getElementById("name");
let btn = document.getElementById("btn");
let out = document.getElementById("out");

btn.addEventListener("click", function(){
    let value = nameinput.value;
    out.innerHTML = "Hello " + value;
});
 