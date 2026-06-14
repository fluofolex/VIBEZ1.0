const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const signupFields = document.getElementById('signupFields');
const submitButton = document.getElementById('submitButton');
const switchModeButton = document.getElementById('switchModeButton');
const switchPrompt = document.getElementById('switchPrompt');
const formMessage = document.getElementById('formMessage');
const backButton = document.getElementById('backButton');
const authForm = document.getElementById('authForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const emailInput = document.getElementById('email');
const confirmPasswordInput = document.getElementById('confirmPassword');

let isSignup = false;

const updateMode = () => {
  isSignup = !isSignup;
  loginTab.classList.toggle('active', !isSignup);
  signupTab.classList.toggle('active', isSignup);
  signupTab.setAttribute('aria-selected', isSignup);
  loginTab.setAttribute('aria-selected', !isSignup);
  signupFields.classList.toggle('hidden', !isSignup);
  submitButton.textContent = isSignup ? 'Create Account' : 'Log In';
  authTitle.textContent = isSignup ? 'Join VIBEZ' : 'Welcome Back';
  authSubtitle.textContent = isSignup ? 'Create your account to access exclusive movies.' : 'Enter your credentials to continue.';
  switchPrompt.textContent = isSignup ? 'Already have an account?' : "Don't have an account?";
  switchModeButton.textContent = isSignup ? 'Log In' : 'Sign Up';
  formMessage.textContent = '';
};

const validateForm = () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    return 'Please enter both username and password.';
  }

  if (isSignup) {
    const email = emailInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    if (!email) {
      return 'Please enter your email address.';
    }
    if (!confirmPassword) {
      return 'Please confirm your password.';
    }
    if (password !== confirmPassword) {
      return 'Passwords do not match. Please try again.';
    }
    if (!email.includes('@') || !email.includes('.')) {
      return 'Please enter a valid email address.';
    }
  }

  return '';
};

const showMessage = (message, isError = false) => {
  formMessage.textContent = message;
  formMessage.style.color = isError ? '#ff8a8a' : '#c8f8a9';
};

loginTab.addEventListener('click', () => {
  if (isSignup) updateMode();
});
signupTab.addEventListener('click', () => {
  if (!isSignup) updateMode();
});
switchModeButton.addEventListener('click', updateMode);

authForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const error = validateForm();
  if (error) {
    showMessage(error, true);
    return;
  }

  submitButton.textContent = isSignup ? 'Welcome!' : 'Signing In...';
  submitButton.disabled = true;
  showMessage(isSignup ? 'Account created successfully.' : 'Login successful.', false);

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1200);
});

backButton.addEventListener('click', () => {
  window.location.href = 'index.html';
});

const handleResize = () => {
  if (window.innerWidth < 420) {
    signupTab.textContent = 'Sign Up';
    loginTab.textContent = 'Login';
  } else {
    signupTab.textContent = 'Sign Up';
    loginTab.textContent = 'Login';
  }
};

window.addEventListener('resize', handleResize);
handleResize();
