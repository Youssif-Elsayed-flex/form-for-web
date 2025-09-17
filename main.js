const email = document.getElementById("email");
const submit = document.getElementById("submit");
const msg = document.getElementsByClassName("massage");

function IsValidEmail(email) {
  if (email.includes('@') && email.includes('.')) {
    msg[0].innerHTML = "Valid Email";
    msg[0].style.color = 'green';
  } else {
    msg[0].innerHTML = "Invalid Email";
    msg[0].style.color = "red";
  }
}

submit.onclick = () => {
  IsValidEmail(email.value);
}