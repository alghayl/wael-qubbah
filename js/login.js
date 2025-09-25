const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const errorMsg = document.getElementById('error');
const successMsg = document.getElementById('success');

form.addEventListener('submit', function (e) {
  e.preventDefault(); 

  if (username.value.trim() === "" || password.value.trim() === "") {
    errorMsg.textContent = "⚠ Please fill all fields.";
    errorMsg.style.display = "block";
    successMsg.style.display = "none";
  } else if (username.value === "test@example.com" && password.value === "1234") {
    successMsg.style.display = "block";
    errorMsg.style.display = "none";
    
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } else {
    errorMsg.textContent = "⚠ Invalid username or password.";
    errorMsg.style.display = "block";
    successMsg.style.display = "none";
  }
});