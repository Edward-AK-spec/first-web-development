
let signUpBtn = document.getElementById("signUp");

signUpBtn.addEventListener("click", () => {
    let firstName = document.getElementById("firstname").value.trim();
    let lastName = document.getElementById("lastname").value.trim();
    let alertBox = document.getElementById("displayMsg");
    


  if(!/^[A-Za-z\s-']+$/.test(firstName)){
    alertBox.textContent = `Please enter a valid first name in letters only`;
    alertBox.style.fontFamily ="verdana";
    alertBox.style.color = "red";
  } else if(!/^[A-Za-z\s-']+$/.test(lastName)){
    alertBox.textContent = `Please enter a valid last name in letters only`; 
     alertBox.style.fontFamily ="verdana";
     alertBox.style.color = "red";
  } 
  else{
      alertBox.textContent = "";
      localStorage.setItem("firstname", firstName);
      localStorage.setItem("lastname", lastName);
     
}

     

     
});
