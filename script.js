// Toggle between Login and Signup
function toggleForms() {
  document.getElementById("login-form").classList.toggle("hidden");
  document.getElementById("signup-form").classList.toggle("hidden");
}

// Sign Up
function signup() {
  const username = document.getElementById("signup-username").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  if (username === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  if (localStorage.getItem(username)) {
    alert("Username already exists!");
    return;
  }

  localStorage.setItem(username, password);
  alert("Sign up successful! You can now log in.");
  toggleForms();
}

// Login
function login() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  const storedPassword = localStorage.getItem(username);

  if (storedPassword && storedPassword === password) {
    localStorage.setItem("loggedInUser", username);
    showMainPage(username);
  } else {
    alert("Invalid username or password!");
  }
}

// Show main dashboard
function showMainPage(username) {
  document.getElementById("auth-section").classList.add("hidden");
  document.getElementById("main-section").classList.remove("hidden");
  document.getElementById("user-display").innerText = username;
}

// Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  document.getElementById("auth-section").classList.remove("hidden");
  document.getElementById("main-section").classList.add("hidden");
}

// Search for skills
function searchSkills() {
  const query = document.getElementById("search-skill").value.toLowerCase();
  const skills = document.querySelectorAll("#skill-container li");

  skills.forEach(skill => {
    if (skill.textContent.toLowerCase().includes(query)) {
      skill.style.display = "block";
    } else {
      skill.style.display = "none";
    }
  });
}

// Video upload preview
function previewVideo(event) {
  const video = document.getElementById("video-preview");
  const file = event.target.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    video.src = url;
    video.classList.remove("hidden");
  }
}

// Auto-login if user already logged in
window.onload = function() {
  const user = localStorage.getItem("loggedInUser");
  if (user) showMainPage(user);
};