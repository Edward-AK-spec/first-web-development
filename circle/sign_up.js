
let signUpBtn = document.getElementById("signUp");



signUpBtn.addEventListener("click", () => {
    let firstName = document.getElementById("firstname").value.trim();
    let lastName = document.getElementById("lastname").value.trim();
    let userName = document.getElementById("username").value.trim();
    let dateOfBirth = document.getElementById("dob").value;
    let alertBox = document.getElementById("displayMsg");
    alertBox.style.fontFamily ="verdana";

    //+ or {2,30}
  if(firstName ==="" && lastName ==="" && userName ==="" && dateOfBirth ===""){
     alertBox.textContent = `Please enter your credentials.`;
     alertBox.style.color = "red";

  }

  else if(!/^[A-Za-z\s-']{2,50}$/.test(firstName)){
    alertBox.textContent = `Please your first name contains invalid characters.`;
    alertBox.style.color = "red";
  } 
  else if(!/^[A-Za-z\s-']{2,50}$/.test(lastName)){
    alertBox.textContent = `Please your last name contains invalid characters.`; 
     alertBox.style.color = "red";

  }
  else if(!/^[A-Za-z0-9_.]{3,16}$/.test(userName)){
    alertBox.textContent = "Please enter a valid user name";
     alertBox.style.color = "red";
  }  

  else if(!dateOfBirth){
    alertBox.textContent =" Please check your date of birth";
     alertBox.style.color = "red";
  }

 // else if(dateofbirth.getFullyear ){
 //   console.log("Birth of birth: "+""+ dateofbirth);
 // }


  else{ 
        firstName =  firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
        lastName =  lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
        userName =  userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase();

         alertBox.textContent = "";
        
         localStorage.setItem("firstname", firstName);
         localStorage.setItem("lastname", lastName);
         localStorage.setItem("username", userName);
         localStorage.setItem("dateofbirth", dateOfBirth);
      
      window.location.replace("sign_up-2.html");
    console.log(`Firstname: ${savedFirstName}\n lastname: ${savedLastName}\n Username: ${savedUserName}\n Date of birth: ${savedDateOfBirth}\n `);
  
     
}





     
//
     
});
