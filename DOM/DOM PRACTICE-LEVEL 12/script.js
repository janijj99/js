let input = document.getElementById("task");
let button = document.getElementById("add");
let list = document.getElementById("list");

button.addEventListener("click", additem);

function additem(){
    let value = input.value;

    if(value === ""){
        return;
    }

    let li = document.createElement("li");
    li.innerText = value;

    list.appendChild(li);
    input.value = "";
 
    li.addEventListener("click", function () {
        li.style.textDecoration = "line-through";
        li.style.color = "red";
    })
    
}
