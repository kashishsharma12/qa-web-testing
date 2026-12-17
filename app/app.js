const $ = (id) => document.getElementById(id);
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]');
const setError = (id, msg) => { $(id).textContent = msg; };
const clearErrors = (ids) => ids.forEach((id) => setError(id, ''));

// ---------- REGISTER ----------
const registerForm = $('register-form');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors(['name-error', 'email-error', 'password-error', 'confirm-error']);
    $('register-success').textContent = '';

    const name = $('name').value.trim();
    const email = $('email').value.trim();
    const password = $('password').value;
    const confirm = $('confirm').value;
    let valid = true;

    if (!name) { setError('name-error', 'Name is required'); valid = false; }
    else if (name.length < 3) { setError('name-error', 'Name must be at least 3 characters'); valid = false; }

    if (!email) { setError('email-error', 'Email is required'); valid = false; }
    else if (!emailRegex.test(email)) { setError('email-error', 'Enter a valid email'); valid = false; }
    else if (getUsers().some((u) => u.email === email)) { setError('email-error', 'Email already registered'); valid = false; }

    if (!password) { setError('password-error', 'Password is required'); valid = false; }
    else if (password.length < 8) { setError('password-error', 'Password must be at least 8 characters'); valid = false; }
    else if (!/\d/.test(password)) { setError('password-error', 'Password must contain a number'); valid = false; }

    if (!confirm) { setError('confirm-error', 'Confirm your password'); valid = false; }
    else if (confirm !== password) { setError('confirm-error', 'Passwords do not match'); valid = false; }

    if (!valid) return;

    const users = getUsers();
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    $('register-success').textContent = 'Registration successful';
    registerForm.reset();
  });
}

// ---------- LOGIN ----------
const loginForm = $('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors(['email-error', 'password-error', 'login-error']);
    const email = $('email').value.trim();
    const password = $('password').value;
    let valid = true;

    if (!email) { setError('email-error', 'Email is required'); valid = false; }
    if (!password) { setError('password-error', 'Password is required'); valid = false; }
    if (!valid) return;

    const user = getUsers().find((u) => u.email === email && u.password === password);
    if (!user) { setError('login-error', 'Invalid email or password'); return; }

    sessionStorage.setItem('currentUser', user.name);
    window.location.href = 'dashboard.html';
  });
}

// ---------- DASHBOARD ----------
const welcome = $('welcome');
if (welcome) {
  const current = sessionStorage.getItem('currentUser');
  if (!current) { window.location.href = 'login.html'; }
  else { welcome.textContent = 'Welcome, ' + current; }
  $('logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'login.html';
  });
}

// ---------- CONTACT ----------
const contactForm = $('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors(['name-error', 'email-error', 'phone-error', 'message-error']);
    $('contact-success').textContent = '';

    const name = $('name').value.trim();
    const email = $('email').value.trim();
    const phone = $('phone').value.trim();
    const message = $('message').value.trim();
    let valid = true;

    if (!name) { setError('name-error', 'Name is required'); valid = false; }
    if (!email) { setError('email-error', 'Email is required'); valid = false; }
    else if (!emailRegex.test(email)) { setError('email-error', 'Enter a valid email'); valid = false; }
    if (!phone) { setError('phone-error', 'Phone is required'); valid = false; }
    else if (!/^\d{10}$/.test(phone)) { setError('phone-error', 'Phone must be 10 digits'); valid = false; }
    if (!message) { setError('message-error', 'Message is required'); valid = false; }
    else if (message.length < 10) { setError('message-error', 'Message must be at least 10 characters'); valid = false; }

    if (!valid) return;
    $('contact-success').textContent = 'Message sent successfully';
    contactForm.reset();
  });
  
}