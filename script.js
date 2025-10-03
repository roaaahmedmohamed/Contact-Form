const form = document.getElementById("contactForm");
    const lastName = document.getElementById("lastName");
    const firstName = document.getElementById("firstName");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const lastNameError = document.getElementById("lastNameError");
    const firstNameError = document.getElementById("firstNameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      // Last name
      if (lastName.value.trim() === "") {
        lastNameError.textContent = "Last name is required.";
        valid = false;
      } else {
        lastNameError.textContent = "";
      }

      // First name
      if (firstName.value.trim() === "") {
        firstNameError.textContent = "First name is required.";
        valid = false;
      } else {
        firstNameError.textContent = "";
      }

      // Email
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
      if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email address.";
        valid = false;
      } else {
        emailError.textContent = "";
      }

      // Message
      if (message.value.trim() === "") {
        messageError.textContent = "Message cannot be empty.";
        valid = false;
      } else {
        messageError.textContent = "";
      }

      if (valid) {
        alert("Form submitted successfully 🚀");
        form.reset();
      }
    });