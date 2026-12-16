const continueBtn = document.getElementById("continuebtn");

continueBtn.addEventListener("click", () => {
    let alertBox = document.getElementById("displayMsg");
    let email = document.getElementBy("email").value.trim();
    let firstAttemptPassword = document.getElementById("firstattemptpassword").value.trim();
    let sconfirmPassword = document.getElementById("comfirmpassword").value.trim();

    if(!/^[A-Za-z0-9]{9,30}/.test(email)){
        alertBox.textContent =`Please enter a valid email address`;
    }

});