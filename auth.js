function openAuth(){
  window.open('login.html', '_blank');
}
function closeAuth(){
  window.close();
}

function showForm(form) {
  document.getElementById('login-form').style.display = form === 'login' ? 'block' : 'none';
  document.getElementById('signup-form').style.display = form === 'signup' ? 'block' : 'none';
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
}

function login(){
  const email = document.getElementById("login-email").value;
  const pass = document.getElementById("login-password").value;
  const errorDiv = document.getElementById("login-error");
  errorDiv.textContent = "";
  
  if(!email || !pass){
    errorDiv.textContent = "Please fill all fields";
    return;
  }
  
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === pass);
  if(user){
    localStorage.setItem('currentUser', JSON.stringify(user));
    alert("Login Successful!");
    closeAuth();
  } else {
    errorDiv.textContent = "Invalid email or password";
  }
}

function signup(){
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const pass = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;
  const errorDiv = document.getElementById("signup-error");
  errorDiv.textContent = "";
  
  if(!name || !email || !pass || !confirm){
    errorDiv.textContent = "Please fill all fields";
    return;
  }
  
  if(pass !== confirm){
    errorDiv.textContent = "Passwords do not match";
    return;
  }
  
  const users = JSON.parse(localStorage.getItem('users')) || [];
  if(users.find(u => u.email === email)){
    errorDiv.textContent = "Email already exists";
    return;
  }
  
  users.push({name, email, password: pass});
  localStorage.setItem('users', JSON.stringify(users));
  alert("Signup Successful! Please login.");
  showForm('login');
}
