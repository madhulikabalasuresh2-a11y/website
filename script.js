// Get the form element
const form = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');

// Listen for form submission
form.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload

  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const eventSelected = document.getElementById('event').value;

  // Store data temporarily in localStorage
  let registrations = JSON.parse(localStorage.getItem('registrations')) || [];
  registrations.push({ name, email, eventSelected });
  localStorage.setItem('registrations', JSON.stringify(registrations));

  // Show success message
  successMessage.style.display = 'block';

  // Reset form
  form.reset();
});