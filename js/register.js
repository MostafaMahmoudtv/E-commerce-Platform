// Predefined admin registration (optional)
let adminUser = {
  userName: "Fares",
  email: "fares@gmail.com",
  phoneNumber: "0102456895",
  Password: "123@admin",
  lRePassword: "123@admin",
  DateBirth: "7/1/2018",
  roles: "admin",
  isAdmin: true
};

localStorage.setItem("admin", JSON.stringify(adminUser));


// Called on register form submit
function storeUserInfo(event) {
  event.preventDefault();

  let form = event.target;
  let userName = form.Username.value;
  let email = form.email.value;
  let phoneNumber = form.telphone.value;
  let Password = form.pass.value;
  let RePassword = form["Re-pass"].value;
  let DateBirth = form.date.value;

  if (Password !== RePassword) {
    alert("Passwords do not match! Please try again");
    return;
  }

  let user = {
    userName,
    email,
    phoneNumber,
    Password,
    lRePassword: RePassword,
    DateBirth,
    roles: "user",
    isAdmin: false
  };

  localStorage.setItem("user", JSON.stringify(adminUser));
  alert("Registration successful!");
  window.location.href = "customer/home.html";
}


// Called when login popup link is clicked
function showLogin() {
  document.getElementById("loginPopup").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginPopup").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}


// Called on login form submit
function checkUser(event) {
  event.preventDefault();

  let emailInput = document.getElementById("CheckUserEmail").value.trim();
  let passInput = document.getElementById("CheckUserPass").value.trim();

  let savedUser = JSON.parse(localStorage.getItem("user"));
  let adminUser = JSON.parse(localStorage.getItem("admin"));

  if (adminUser && emailInput == adminUser.email && passInput == adminUser.Password) {
    localStorage.setItem("user", JSON.stringify(adminUser));
    alert("Admin login successful!");
    window.location.href = "customer/home.html";
    return;
  }

  if (!savedUser) {
    alert("No user found. Please register first.");
    return;
  }

  if (savedUser.email == emailInput && savedUser.Password == passInput) {
    alert("User login successful!");
    window.location.href = "customer/home.html";
  } else {
    alert("Incorrect email or password.");
  }
}