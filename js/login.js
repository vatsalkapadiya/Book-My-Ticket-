let password_eye = document.getElementById("password");
let toggleEye = document.querySelector(".toggle-eye");

toggleEye.addEventListener("click", () => {
    const type = password_eye.getAttribute("type") === "password" ? "text" : "password";
    password_eye.setAttribute("type", type)

    toggleEye.classList.toggle("fa-eye");
    toggleEye.classList.toggle("fa-eye-slash");


});
function validateForm() {
    let email = document.getElementById("email").value.trim();
    let password_check = document.getElementById("password").value.trim();
    let email_error = document.getElementById("email_error");
    let password_error = document.getElementById("password_error");
    let validateForm = true;
    if (email === "") {
        email_error.style.color = '#fff';
        email_error.style.fontSize = '12px';
        email_error.innerHTML = "Please Enter Email ";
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
    else {
        password_error.innerHTML = ""

    }
    if (!validateForm) {
        return false;
    }

    if (password_check == "admin123" && email === "myadmin123@gmail.com") {
        window.location.href = "./admin.html";
        return false;
    }

    window.location.href = "../user/home.html";
    return false;
}


