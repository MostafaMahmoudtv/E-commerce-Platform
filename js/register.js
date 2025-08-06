import {showMessage} from "./message"
// Initialize users array if it doesn't exist
if (!localStorage.getItem('users')) {
  localStorage.setItem('users', JSON.stringify([]));
}

// Predefined admin user
const adminUser = {
  userName: "Fares",
  email: "fares@gmail.com",
  phoneNumber: "0102456895",
  password: "123@admin",
  dateOfBirth: "7/1/2018",
  role: "admin",
  isAdmin: true
};

// Add admin user if not already exists
const users = JSON.parse(localStorage.getItem('users'));
if (!users.some(user => user.isAdmin)) {
  users.push(adminUser);
  localStorage.setItem('users', JSON.stringify(users));
}

// Register new user
function storeUserInfo(event) {
  event.preventDefault();

  const form = event.target;
  const userName = form.Username.value.trim();
  const email = form.email.value.trim();
  const phoneNumber = form.telphone.value.trim();
  const password = form.pass.value;
  const confirmPassword = form['Re-pass'].value;
  const dateOfBirth = form.date.value;

  // Basic validation
  if (password !== confirmPassword) {
    showMessage("Passwords do not match! Please try again","error");
    return;
  }

  const newUser = {
    userId: generateUserId(),
    userName,
    email,
    phoneNumber,
    password,
    dateOfBirth,
    role: "user",
    isAdmin: false,
    registrationDate: new Date().toISOString()
  };
  
  function generateUserId() {
    // Example: user_1691438123456_ab12
    return "user_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4);
  }
  // Get all users
  const users = JSON.parse(localStorage.getItem('users'));

  // Check if email already exists
  if (users.some(user => user.email === email)) {
    showMessage("Email already registered!", "error");
    return;
  }

  // Add new user
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  // Set current user session
  localStorage.setItem('currentUser', JSON.stringify(newUser));

  showMessage("Registration successful!", "success");
  window.location.href = "customer/home.html";
}

// User login
function checkUser( event ) {
  event.preventDefault();

  const emailInput = document.getElementById( "CheckUserEmail" ).value.trim();
  const passInput = document.getElementById( "CheckUserPass" ).value.trim();

  const users = JSON.parse( localStorage.getItem( 'users' ) );

  // Check admin login
  const admin = users.find( user => user.isAdmin && user.email === emailInput );
  if ( admin && admin.password === passInput ) {
    localStorage.setItem( 'currentUser', JSON.stringify( admin ) );

    window.location.href = "customer/home.html";
    return;
  }

  if ( !savedUser ) {
    showMessage("No user found. Please register first.", "error");
    return;
  }

  if ( savedUser.email == emailInput && savedUser.Password == passInput ) {
    // Check regular user login
    const user = users.find( u => u.email === emailInput && u.password === passInput );
    if ( user ) {
      localStorage.setItem( 'currentUser', JSON.stringify( user ) );
      showMessage("User login successful!","sucsses");
      window.location.href = "customer/home.html";
    } else {
      window.location.href = "../index.html";
    }
  }
}
// Login popup functions (unchanged)
function showLogin() {
  document.getElementById("loginPopup").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginPopup").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}