let nameinput = document.getElementById("name");
let ageinput = document.getElementById("age");
let btn = document.getElementById("btn");                //  sbki value leli
let out = document.getElementById("out");

btn.addEventListener("click", function(){

    let name = nameinput.value;
    let age = ageinput.value;


    if(name === "" || age === ""){
        out.innerText = "fill both fields";                      // condition and work
        return;
    }
    out.innerHTML = "name: " + name + "  |  age: " + age;            // work 2

    nameinput.value = "";
    ageinput.value = "";                                         // work 3
});

