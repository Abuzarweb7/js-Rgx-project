
const userName = document.querySelector("#nameInput")
const userEmail = document.querySelector("#emailInput")
const userPhone = document.querySelector("#numInput")
const userAge = document.querySelector("#ageInput")

const nameRegex = /^[A-Za-z]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const pkPhoneRegex = /^(?:\+92|92|0)3[0-9]{9}$/;
const ageRegex = /^(1[89]|[2-5][0-9]|60)$/;

function userLogin(){
    console.log(userName.value);
}