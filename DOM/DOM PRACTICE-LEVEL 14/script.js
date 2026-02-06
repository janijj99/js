let input = document.getElementById("task");
let button = document.getElementById("add");
let list = document.getElementById("list");

// add via button
button.addEventListener("click", addItem);

// add via Enter
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addItem();
    }
});

function addItem() {
    let value = input.value;
    if (value === "") return;

    // li
    let li = document.createElement("li");

    // text span (taaki delete click pe toggle na ho)
    let text = document.createElement("span");
    text.innerText = value;

    // ✔️ done / undo toggle (sirf text pe)
    text.addEventListener("click", function () {
        if (text.style.textDecoration === "line-through") {
            text.style.textDecoration = "none";
            text.style.color = "black";
        } else {
            text.style.textDecoration = "line-through";
            text.style.color = "gray";
        }
    });

    // ❌ delete button
    let del = document.createElement("button");
    del.innerText = "❌";
    del.style.marginLeft = "10px";

    del.addEventListener("click", function (e) {                         //stopPropagation() is se ye function sbse important hojayega bakui sbko chodke ye kam krega phle 
        e.stopPropagation(); // parent click se bachao
        li.remove();
    });

    li.appendChild(text);
    li.appendChild(del);
    list.appendChild(li);

    input.value = "";
}
