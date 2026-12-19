let email = document.querySelector("#email");
let pw = document.querySelector("#password");
let form = document.querySelector("#loginForm");

form.addEventListener("submit", function(dets) {
    dets.preventDefault();

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    let emailans = emailRegex.test(email.value);
    let passans = passwordRegex.test(pw.value);

    if (!emailans) {
        document.querySelector("#emailError").textContent = "Email is incorrect";
    }

    if (!passans) {
        document.querySelector("#passwordError").textContent = "Password is incorrect";
    }
})
