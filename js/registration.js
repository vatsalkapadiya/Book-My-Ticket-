let password_eye = document.getElementById("password");
let toggleEye = document.querySelector(".toggle-eye");

toggleEye.addEventListener("click", () => {
    const type = password_eye.getAttribute("type") === "password" ? "text" : "password";
    password_eye.setAttribute("type", type)

    toggleEye.classList.toggle("fa-eye");
    toggleEye.classList.toggle("fa-eye-slash");


});
function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password_check = document.getElementById("password").value.trim();
    let dob = document.getElementById("date").value.trim();

    let name_error = document.getElementById("name_error");
    let email_error = document.getElementById("email_error");
    let password_error = document.getElementById("password_error");
    let dob_error=document.getElementById("date_error");
    let validateForm = true;

    if (name === "") {
        name_error.style.color = '#fff';
        name_error.style.fontSize = '12px';
        name_error.innerHTML = "Please Enter  Name ";
        validateForm = false;
    }
    else {
        name_error.innerHTML = "";

    }

    if (email === "") {
        email_error.style.color = '#fff';
        email_error.style.fontSize = '12px';
        email_error.innerHTML = "Please Enter  Email ";
        validateForm = false;
    }
    else if (email === "myadmin123@gmail.com") {
        email_error.style.color = '#fff';
        email_error.style.fontSize = '12px';
        email_error.innerHTML = "Please Enter Valid Email ";
        validateForm = false;
    }
    else {
        email_error.innerHTML = "";

    }

    if (password_check.length < 6) {
        password_error.style.color = '#fff';
        password_error.style.fontSize = '12px';
        password_error.innerHTML = "Password must be at least 6 characters";
        validateForm = false;
    }
    else if (password_check == "admin123") {
        password_error.style.color = '#fff';
        password_error.style.fontSize = '12px';
        password_error.innerHTML = "Enter Valid Password";
        validateForm = false;
    }
    else {
        password_error.innerHTML = ""

    }

    if (dob === "") {
        dob_error.style.color = '#fff';
        dob_error.style.fontSize = '12px';
        dob_error.innerHTML = "Please select your date of birth";
        validateForm = false;
    }
    else {
        dob_error.innerHTML = "";

    }
    if (!validateForm) {
        return false;
    }

}


