// Store predefined admin manually (only once)
if (!localStorage.getItem("users")) {
  let adminUser = {
    userName: "Fares",
    email: "fares@gmail.com",
    phoneNumber: "0102456895",
    Password: "123@admin",
    RePassword: "123@admin",
    DateBirth: "7/1/2018",
    roles: "admin",
    isAdmin: true
  };

  // Initialize array with admin
  localStorage.setItem("users", JSON.stringify([adminUser]));
}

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
    alert("Passwords do not match! Please try again.");
    return;
  }

  let user = {
    userName,
    email,
    phoneNumber,
    Password,
    DateBirth,
    roles: "user",
    isAdmin: false
  };

  // Get existing users from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if user already exists
  let exists = users.some(u => u.email === email);
  if (exists) {
    alert("User already registered with this email.");
    showLogin();
    return;
  }

  // Add user to array
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful!");
  window.location.href = "customer/home.html";
}

function checkUser(event) {
  event.preventDefault();

  let emailInput = document.getElementById("CheckUserEmail").value.trim();
  let passInput = document.getElementById("CheckUserPass").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Find user matching the email and password
  let foundUser = users.find(
    u => u.email === emailInput && u.Password === passInput
  );

  if (foundUser) {
    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    
    if (foundUser.isAdmin) {
      alert("Admin login successful!");
    } else {
      alert("User login successful!");
    }

    window.location.href = "customer/home.html";
  } else {
    alert("Incorrect email or password.");
  }
}

function showLogin() {
  document.getElementById("loginPopup").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginPopup").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}
