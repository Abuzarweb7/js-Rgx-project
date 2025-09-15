


const userName = document.querySelector("#nameInput");
const userEmail = document.querySelector("#emailInput");
const userPhone = document.querySelector("#numInput");
const userAge = document.querySelector("#ageInput");

let nameRegex = /^[A-Za-z]+$/;
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let pkPhoneRegex = /^(?:\+92|92|0)3[0-9]{9}$/;
let ageRegex = /^(1[89]|[2-5][0-9]|60)$/;

function userLogin() {
  if (
    nameRegex.test(userName.value) &&
    emailRegex.test(userEmail.value) &&
    pkPhoneRegex.test(userPhone.value) &&
    ageRegex.test(userAge.value)
  ) {
     Swal.fire({
      title: "Good job!",
      text: "Form is Sumbit sucessfuly!",
      icon: "success"
    });
  } else {
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Something went wrong!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
  }
}


