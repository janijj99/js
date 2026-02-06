let nameinput = document.getElementById("name");
let btn = document.getElementById("btn");           //velue leli
let out = document.getElementById("out");


// kamkarvaneke liye fuction banyege 

btn.addEventListener("click", function(){                  //function banaya 

    let value = nameinput.value;
        
    // chack krvanu ke khanama kai lakhelu che ke nahi 
    if(value === ""){
        out.innerHTML = "please enter your name";                      //kam 1
        return;
    }

    //show output
    out.innerHTML = value + " is your name ?";                         //kam 2

    // have value mil gyi to vo box khali krne jisme ham output lete he 
    nameinput.value = "";                                                   //kam3

});

