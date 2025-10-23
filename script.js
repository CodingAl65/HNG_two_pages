document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("error-name"),
      validate: (value) => value.trim() !== ""
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("error-email"),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("error-subject"),
      validate: (value) => value.trim() !== ""
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("error-message"),
      validate: (value) => value.trim().length >= 10
    },
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    Object.keys(fields).forEach((key) => {
      const { input, error, validate } = fields[key];
      if (!validate(input.value)) {
        error.classList.remove("hidden");
        input.classList.add("border-red-500");
        isValid = false;
      } else {
        error.classList.add("hidden");
        input.classList.remove("border-red-500");
      }
    });

    if (isValid) {
      successMessage.classList.remove("hidden");
      form.reset();
    } else {
      successMessage.classList.add("hidden");
    }
  });
});
