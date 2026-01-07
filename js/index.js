function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const errorMsg = document.getElementById("error-msg");
  
    // Admin login
    if (role === "admin" && username === "admin" && password === "admin123") {
      window.location.href = "admin-dashboard.html";
      return false;
    }
  
    // User login
    if (role === "user" && username === "user" && password === "user123") {
      window.location.href = "dashboard.html";
      return false;
    }
  
    // Invalid credentials
    errorMsg.innerText = "Invalid username or password";
    return false;
  }
  