function validateForm() {
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value.trim();
  const age = document.getElementById('age').value.trim();
  const msgBox = document.getElementById('message');

  if (email === '') {
    msgBox.textContent = 'Please enter an email.';
    msgBox.style.color = 'red';
    return false;
  }

  if (pass === '') {
    msgBox.textContent = 'Please enter a password.';
    msgBox.style.color = 'red';
    return false;
  }

  if (age === '') {
    msgBox.textContent = 'Please enter your age.';
    msgBox.style.color = 'red';
    return false;
  }

  msgBox.textContent = 'Login successful!';
  msgBox.style.color = 'green';
  return true;
}

function validate(e) {
  e.preventDefault();
  validateForm();
}

// submit validation
document.getElementById('loginForm').addEventListener('submit', validate);

// real-time validation
document.getElementById('email').addEventListener('input', validateForm);
document.getElementById('password').addEventListener('input', validateForm);
document.getElementById('age').addEventListener('input', validateForm);