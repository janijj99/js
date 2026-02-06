let input = document.getElementById("task");
let button = document.getElementById("add");
let list = document.getElementById("list");

// button se add
button.addEventListener("click", addItem);

// enter se add
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addItem();
    }
});

function addItem() {

    let value = input.value;

    if (value === "") {
        return;
    }

    let li = document.createElement("li");
    li.innerText = value;

    // ✔️ done / undo toggle
    li.addEventListener("click", function () {

        if (li.style.textDecoration === "line-through") {
            li.style.textDecoration = "none";
            li.style.color = "black";
        } else {
            li.style.textDecoration = "line-through";
            li.style.color = "gray";
        }

    });

    list.appendChild(li);
    input.value = "";
}
