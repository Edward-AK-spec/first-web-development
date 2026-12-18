
function login_btn(e){
    e.preventDefault();

    const userEmail = document.getElementById("email").value.trim().toLowerCase();
    const passWord = document.getElementById("userPass").value;
    const savedPassword = localStorage.getItem("firstattemptpassword");
    const savedEmail = localStorage.getItem("emailId");
    let alertBox =  document.getElementById("displayMsg");


    if(userEmail === savedEmail && passWord === savedPassword){
        sessionStorage.setItem("loggedin", "true");
        alertBox.textContent = `Successfully Login`;
        alertBox.style.color ="green";
        setTimeout( () => {
            window.location.replace("dashboard.html");
        }, 2000 )
    } 
    else if(!savedEmail || !savedPassword){
        alertBox.textContent = "No account found. Please sign up first. ";
        alertBox.style.color ="red";
    }
    else if(userEmail ==="" && passWord ===""){
        alertBox.textContent = "Please enter your credentials";
        alertBox.style.color = "red";
    }
    else if(userEmail ===""){
        alertBox.textContent = "Please enter your email";
        alertBox.style.color = "red";
    } 
    else if(passWord === ""){
        alertBox.textContent = "Please enter your password";
        alertBox.style.color = "red";
    }
    else if(userEmail !== savedEmail && passWord !== savedPassword){
        alertBox.textContent ="Please your credential does not match";
        alertBox.style.color = "red";
    }
    else {
        alertBox.textContent ="Invalid credentials";
        alertBox.style.color = "red";
    }
}


  document.getElementById("signUp").addEventListener("click", ()=> {
    setTimeout( ()=>{
        window.location.href="sign_up.html";
    },1000);
    });
