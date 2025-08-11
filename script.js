let container = document.getElementById('container')

toggle = () => {
	container.classList.toggle('sign-in')
	container.classList.toggle('sign-up')
}

setTimeout(() => {
	container.classList.add('sign-in')
}, 200)

    // SIGN UP FUNCTION
function signUp(event) {
    event.preventDefault(); // ফর্ম সাবমিট বন্ধ রাখে

    let username = document.getElementById("signup-username").value.trim();
    let email = document.getElementById("signup-email").value.trim();
    let password = document.getElementById("signup-password").value;
    let confirmPassword = document.getElementById("signup-confirm").value;

    // সব ফিল্ড চেক
    if (!username || !email || !password || !confirmPassword) {
        alert("Please fill all fields");
        return;
    }

    // পাসওয়ার্ড মিনিমাম ৫ ক্যারেক্টার চেক
    if (password.length < 5) {
        alert("Password must be at least 5 characters long.");
        return;
    }

    // পাসওয়ার্ডে কমপক্ষে ১টা special character চেক
    let specialCharPattern = /[!@#$%^&*(),.?":{}|<>]/;
    if (!specialCharPattern.test(password)) {
        alert("Password must contain at least one special character (!@#$ etc).");
        return;
    }

    // পাসওয়ার্ড মিল চেক
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
        let formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);

    fetch("signup.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        if (data.status === "success") {
            toggle(); // switch to sign-in form
        }
    })
    .catch(err => {
        alert("Error: " + err);
    });


    // লোকাল স্টোরেজে সেভ
    let user = {
        username: username,
        email: email,
        password: password
    };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Sign up successful! Please sign in.");

    // সাইন ইন ফর্মে সুইচ
    toggle();
}

    // SIGN IN FUNCTION
    function auth(event) {
        event.preventDefault(); // prevent form from reloading

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter both fields");
        return;
    }

    let formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    fetch("signin.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        if (data.status === "success") {
            window.location.href = "2nd-home.html";  // Redirect on success
        }
    })
    .catch(err => {
        alert("Error: " + err);
    });
}
