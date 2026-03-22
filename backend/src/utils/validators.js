const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return emailRegex.test(String(email || '').trim());
}

function validatePersonInput({ full_name, email }) {
  const errors = {};

  if (!String(full_name || '').trim()) {
    errors.full_name = 'FULL_NAME_REQUIRED';
  }

  if (!String(email || '').trim()) {
    errors.email = 'EMAIL_REQUIRED';
  } else if (!isValidEmail(email)) {
    errors.email = 'INVALID_EMAIL_FORMAT';
  }

  return errors;
}

module.exports = {
  isValidEmail,
  validatePersonInput,
};
