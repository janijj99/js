let nameInput = document.getElementById("name");
let ageInput = document.getElementById("age");
let btn = document.getElementById("btn");
let out = document.getElementById("out");

// page load pe data show karo
let savedName = localStorage.getItem("name");
let savedAge = localStorage.getItem("age");

if (savedName && savedAge) {
    out.innerText = "Name: " + savedName + " | Age: " + savedAge;
}

btn.addEventListener("click", function () {

    let name = nameInput.value;
    let age = ageInput.value;

    if (name === "" || age === "") {
        out.innerText = "Fill both fields";
        return;
    }

    // save data
    localStorage.setItem("name", name);
    localStorage.setItem("age", age);

    // show data
    out.innerText = "Name: " + name + " | Age: " + age;

    // clear inputs
    nameInput.value = "";
    ageInput.value = "";
});
