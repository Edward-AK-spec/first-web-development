const continueBtn = document.getElementById("continuebtn");

continueBtn.addEventListener("click", () => {
    let firstName = localStorage.getItem("firstname");
    let alertBox = document.getElementById("displayMsg");
    let emailAd = document.getElementById("email").value.trim();
    let firstAttemptPassword = document.getElementById("firstattemptpassword").value.trim();
    let confirmPassword = document.getElementById("confirmpassword").value.trim();

    if(emailAd ==="" && firstAttemptPassword ==="" &&  confirmPassword ===""){
        alertBox.textContent = "Please enter your credentials.";
        alertBox.style .color = "red";
    } 
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailAd)){
        alertBox.textContent =`Please enter a valid email address`;
        alertBox.style.color = "red";
    } else if(!/^[A-Za-z0-9#%*!-]{4,16}/.test(firstAttemptPassword.trim())){
        alertBox.textContent ="Please enter a valid password";
        alertBox.style.color = "red";
    } else if(!/^[A-Za-z0-9#%*!-]{4,16}/.test(confirmPassword.trim())){
        alertBox.textContent ="Invalid Password";
        alertBox.style.color ="red";

    } else if(firstAttemptPassword !== confirmPassword){
        alertBox.textContent ="Password mismatching";
        alertBox.style.color ="red";
    }
    
    else {
     
       // window.location.replace("sign-up-page3");

    emailAd = emailAd.toLowerCase();
    localStorage.setItem("emailId", emailAd);
    localStorage.setItem("firstattemptpassword", firstAttemptPassword);
    localStorage.setItem("confirmpassword", confirmPassword);

    const emailid = localStorage.getItem("emailId");
    const firstAttemptPass = localStorage.getItem("firstattemptpassword");
    const confirmPass = localStorage.getItem("confirmpassword");
    alertBox.textContent = firstName + " " + "your account has been successfully created";
    alertBox.style.color = "green";

    console.log(`Email: ${emailid} \n Password: ${firstAttemptPass} \n Confirm Password:  ${confirmPass}`);
    }
    


});