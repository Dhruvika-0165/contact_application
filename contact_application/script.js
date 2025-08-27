const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  let isValid = validateForm();

  if (isValid) {
    formMessage.style.color = 'green';
    formMessage.textContent = 'Sending message...';

    // Simulate form submission delay
    setTimeout(() => {
      formMessage.textContent = 'Thank you for contacting us! We will reply shortly.';
      form.reset();
    }, 1500);
  }
});

function validateForm() {
  let valid = true;

  // Validate Name
  const name = form.name;
  if (name.value.trim() === '') {
    showError(name, 'Please enter your name.');
    valid = false;
  }

  // Validate Email
  const email = form.email;
  if (email.value.trim() === '') {
    showError(email, 'Please enter your email.');
    valid = false;
  } else if (!validateEmail(email.value.trim())) {
    showError(email, 'Please enter a valid email address.');
    valid = false;
  }

  // Validate Subject
  const subject = form.subject;
  if (subject.value.trim() === '') {
    showError(subject, 'Please enter a subject.');
    valid = false;
  }

  // Validate Message
  const message = form.message;
  if (message.value.trim() === '') {
    showError(message, 'Please enter your message.');
    valid = false;
  }

  return valid;
}

function showError(input, message) {
  const formGroup = input.parentElement;
  const errorMsg = formGroup.querySelector('.error-msg');
  errorMsg.textContent = message;
  errorMsg.style.display = 'block';
}

function clearErrors() {
  const errors = document.querySelectorAll('.error-msg');
  errors.forEach((el) => {
    el.style.display = 'none';
  });
  formMessage.textContent = '';
}

function validateEmail(email) {
  // Simple email regex
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}
