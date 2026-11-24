

btnB = document.getElementById("btn")
let showBtn;
password = document.getElementById("passWord").value;
showpass = document.getElementById("showPassword");

btnB.addEventListener("click", ()=>{
  password.style.innerhtml = showpass;
  password.style.display="block";
  

})

const btnB = document.getElementById("btn");
const passwordInput = document.getElementById("passWord");
const showpass = document.getElementById("showPassword");

btnB.addEventListener("click", () => {
  showpass.style.display = "block";
  showpass.textContent = passwordInput.value;
});

    


