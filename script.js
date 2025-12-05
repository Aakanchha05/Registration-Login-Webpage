document.getElementById("showLogin").onclick = () => {
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
};

document.getElementById("showRegister").onclick = () => {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
};

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phnnumber").value.trim();
    let dob = document.getElementById("dateofbirth").value;
    let password = document.getElementById("Password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (phone.length !== 10 || isNaN(phone)) {
        alert("Phone number must be 10 digits!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    let user = { name, email, phone, dob, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful!");

    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("No user found. Please register first.");
        return;
    }

    if (email === user.email && password === user.password) {
        alert("Login Successful!");
    } else {
        alert("Incorrect email or password!");
    }
});
