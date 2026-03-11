    // JavaScript code for form validation
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const inputField = document.querySelector("input");

    form.addEventListener("submit", function (event) {

        // Prevent form from submitting
        event.preventDefault();

        // Retrieve the input field value
        const inputValue = inputField.value.trim();

        // Regular expression pattern for alphanumeric input
        const alphanumericPattern = /^[a-zA-Z0-9]+$/;

        // Check if the input value matches the pattern
        if (alphanumericPattern.test(inputValue)) {

            // Valid input: display confirmation and submit the form
            alert("Success! Form submitted correctly.");

        } else {

            // Invalid input: display error message
            alert("Error: Input must contain only letters and numbers (no spaces or special characters).");

        }

    });

});