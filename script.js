let form = document.querySelector("form")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let btn =  document.querySelector("#btn")

form.addEventListener("submit",function(dets){
    dets.preventDefault();

     document.querySelector("#emailError").textContent = "";
      document.querySelector("#passwordError").textContent = ""

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

   let emailans =  emailRegex.test(email.value)
    let passwordans= passwordRegex.test(password.value);

    let isValid = true;


    if(!emailans){
        document.querySelector("#emailError").textContent = "Enter valid Email";
        document.querySelector("#emailError").style.display = "initial"
        isValid = false;
    }

    if(!passwordans){
        document.querySelector("#passwordError").textContent = "Enter valid Password";
        document.querySelector("#passwordError").style.display = "initial"
        isValid = false;
    }

    if(isValid){
        console.log("Success")
        document.querySelector("#success").textContent = "Success";
        document.querySelector("#success").style.display = "initial"
    }

})
    