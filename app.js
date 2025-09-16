
// 1 pala input banana hai 4 Inputs done 
// 2 js mai wos ko bolani hai done 
//  3 aur won ka value ko show krli console mai done  
// 4 pr won ko test matid yani rgx objext hai str nhi wos ko laghi sai oghi done 
// 5 abi sab input mai yani ak ak input mai glti hoi to erorr ajye aur show ho ka isko coreect kro age agr khrb ho to show erorr ajye   

// 6 !is laya lagay q ka true ha to false mai ajye 











const userName = document.querySelector("#nameInput");
const userEmail = document.querySelector("#emailInput");
const userPhone = document.querySelector("#numInput");
const userAge = document.querySelector("#ageInput");

let nameRegex = /^[A-Za-z]+$/;
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let pkPhoneRegex = /^(?:\+92|92|0)3[0-9]{9}$/;
let ageRegex = /^(1[89]|[2-5][0-9]|60)$/;

function userLogin() {
  if (!nameRegex.test(userName.value)){
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "plzz Correct your name",
  footer: '<a href="#">Why do I have this issue?</a>'
});
  }


  else if(!emailRegex.test(userEmail.value)){
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "plzz Correct your Email",
  footer: '<a href="#">Why do I have this issue?</a>'
});
  }

  else if(!pkPhoneRegex.test(userPhone.value)){
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "plzz Correct your Phone Number",
  footer: '<a href="#">Why do I have this issue?</a>'
});
  }
  else if(!ageRegex.test(userAge.value)){
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "plzz Correct your age",
  footer: '<a href="#">Why do I have this issue?</a>'
});
  }
    else{
      Swal.fire({
  title: "Good job!",
  text: "foam is sumbit successfully",
  icon: "success"
});
    }
  
  
  } 


