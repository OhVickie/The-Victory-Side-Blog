/**I need to validate the name field, email field and that the inquiry has a certain number of characters */
/*Will I have three methods? validateEmail, validateFullName, validateInquiry 
or would I use the default built-in browser validation
It already works for email*/


const form = document.getElementById("myform");
let text;


form.addEventListener("submit", (e) => {
    e.preventDefault();
    validation();
})


/* function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let email = document.getElementById("email").value;
    let emailErrorMessage = document.getElementById("email-error-message");

    if (email !== emailPattern) {
        text = "Please enter valid email";
    }
    emailErrorMessage.innerHTML = text;
} */


function validation() {
    /* let inquiry = document.getElementById("inquiry").value;
    let errorMessage = document.getElementById("error-message");

    errorMessage.style.padding = ".8rem"; */
    /* if (inquiry.length > 200) {
        text = "Please enter valid inquiry";
    }

    errorMessage.innerHTML = text; */

    alert("Form Submitted Successfully!");
    return true;
}